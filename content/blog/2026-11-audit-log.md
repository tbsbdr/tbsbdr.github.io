---
draft: true # temporär ausgeblendet
date: 2026-11-17
title: "Audit Log für SIEM und Zertifizierungen"
kicker: "OpenCloud Feature Drop · Audit-Log"
description: "Wer OpenCloud selbst betreibt, muss für Zertifizierungen und nach Vorfällen belegen können, wer was getan hat. Das neue Audit-Log in 9.3.0 hält Akteur, Adresse, Anmeldeweg und Ergebnis jeder Aktion fest, auch gescheiterte und verweigerte. Es verwendet Feldnamen nach OpenTelemetry und OCSF, damit es ohne eigenen Parser im SIEM ankommt. Passwörter, Tokens und Dateiinhalte schreibt es nie."
teaser: "Wer hat was getan? Das Audit-Log in OpenCloud 9.3.0 liefert Belege für Zertifizierungen und landet ohne eigenen Parser im SIEM."
themen: [OpenCloud, Tech, Souveränität]
image: images/posts/audit-log.svg
slug: audit-log
aliases: [/2026/11/audit-log/]
---

Eine Organisation, die ihre Dateien auf eigenen Servern ablegt statt bei einem großen Anbieter, entscheidet sich für Kontrolle: Sie weiß, wo die Daten liegen, wer die Maschinen wartet und welcher Code auf ihnen läuft. Diese Kontrolle bleibt allerdings unvollständig, solange sie sich nicht belegen lässt. Spätestens wenn eine Zertifizierung ansteht, eine Prüferin nach den Protokollen fragt oder ein Vorfall aufgeklärt werden muss, reicht es nicht, die Server im eigenen Rechenzentrum zu haben. Gefragt ist dann, wer wann welche Datei geöffnet, geteilt oder gelöscht hat, wer sich vergeblich anzumelden versuchte und von wo aus. Für viele Organisationen hängen daran Aufträge oder die Zulassung zu Ausschreibungen.

Open Source erleichtert solche Nachweise von Anfang an, weil sich jede Zeile Code prüfen lässt. Wer wissen will, ob eine Software heimlich Daten an Dritte sendet, kann nachsehen, statt einer Zusicherung vertrauen zu müssen. Bisher fehlte ein Protokoll, das die Fragen von Prüfern und Sicherheitsteams vollständig beantwortet. Das alte Audit-Log von OpenCloud nannte bei Dateiaktionen den Eigentümer der Datei statt der Person, die gehandelt hatte, verzeichnete keine Client-Adresse und sah nur erfolgreiche Aktionen, weshalb gescheiterte Anmeldungen fehlten. Downloads zählte es bereits, wenn sie begannen.

## Strukturierte Events in JSON

Mit OpenCloud 9.3.0 ersetzt ein neu gebautes Audit-Log das alte. Jedes Ereignis ist eine Zeile JSON, die festhält, was geschehen ist, wann, wer gehandelt hat, auf welchem Weg sich diese Person angemeldet hat, von welcher Adresse sie kam, welches Objekt betroffen war und ob die Aktion gelang, scheiterte oder verweigert wurde. Ein fehlgeschlagener Login sieht so aus:

```json
{"event.name":"opencloud.auth.login","event.code":"A001F","time":"2026-10-28T09:14:03.512Z","outcome":"failure","outcome.reason":"invalid_credentials","severity":"warning","actor.type":"user","actor.name":"alice","auth.method":"basic","client.address":"203.0.113.7","user_agent.original":"Mozilla/5.0 ...","target.type":"user","target.name":"alice","service.name":"proxy","ocsf.class_uid":3002}
```

Wer Passwörter durchprobiert, hinterlässt eine Folge gescheiterter Anmeldungen mit Adresse und Client, die ein SIEM als Muster erkennt. Ein Benutzer, der sich selbst eine höhere Rolle zu geben versucht, erscheint als verweigerte Aktion, statt gar nicht aufzutauchen. Ein abgebrochener Download ist als solcher erkennbar, was bei der Frage, ob Daten das Haus verlassen haben, den Ausschlag gibt. Zugriffe über öffentliche Links tragen den Link als Akteur, Gäste erscheinen als Gäste, sodass sich auch dort rekonstruieren lässt, auf welchem Weg ein Dokument geöffnet wurde.

## ISO 27001, BSI und OpenTelemetry

Zertifizieren lassen soll sich auch eine Organisation, die keine eigene Security-Abteilung hat. Deshalb verlangt das Log keinen selbst geschriebenen Parser, der gepflegt werden müsste und beim nächsten Update bricht. Die Feldnamen folgen den semantischen Konventionen von OpenTelemetry, die Werkzeuge wie Splunk oder Elastic bereits verstehen. Jeder Datensatz ist zusätzlich einer Klasse des Open Cybersecurity Schema Framework (OCSF) zugeordnet, auf das unter anderem AWS Security Lake und Google SecOps normalisieren. Jedes Ereignis ist genau einmal in einem Katalog definiert und trägt einen stabilen Code, etwa `A001F` für eine gescheiterte Anmeldung. Neue Felder dürfen hinzukommen, bestehende ändern sich nicht, weshalb eine Alarmregel, die heute geschrieben wird, auch nach dem nächsten Release noch greift und der Aufwand für ein kleines IT-Team bei einer einmaligen Einrichtung bleibt.

ISO/IEC 27001 verlangt in Control A.8.15, dass Aktivitäten, Fehler und sicherheitsrelevante Ereignisse aufgezeichnet und aufbewahrt werden. Der IT-Grundschutz des BSI fordert in OPS.1.1.5 und DER.1, solche Ereignisse zentral zu sammeln und auszuwerten, während der Kriterienkatalog C5 in OPS-10 die Protokollierung und Überwachung von Cloud-Diensten beschreibt. NIS2 verpflichtet betroffene Einrichtungen in den Artikeln 21 und 23 zu einem geregelten Umgang mit Vorfällen und zu einer Frühwarnung binnen 24 Stunden, die DSGVO zu einer Meldung von Datenpannen binnen 72 Stunden. Fragebögen zu diesen Anforderungen lassen sich mit dem neuen Log belegbar beantworten. Die manipulationssichere Aufbewahrung, etwa in WORM-Speicher oder im SIEM, bleibt ebenso Sache des Betreibers wie die Zertifizierung selbst.

Ebenso wichtig für eine Prüfung ist, was nicht im Log steht. Passwörter, Tokens und Dateiinhalte werden nie geschrieben, öffentliche Links erscheinen mit ihrer Share-ID und bei einem fehlgeschlagenen Aufruf mit einem Hash des Tokens, während bei geänderten Links nur vermerkt wird, ob ein Passwort gesetzt ist. Ein Protokoll voller Passwörter und Tokens wäre selbst ein Sicherheitsrisiko und verstieße gegen die Datenminimierung, die die DSGVO verlangt.

## Zustellung über NATS und OTLP

Ihre Ereignisse schreiben Proxy, Graph, Frontend, Sharing und Storage-Users in einen Stream in NATS, aus dem der Audit-Dienst sie liest und auf stdout ausgibt oder per OTLP an einen OpenTelemetry Collector sendet. 7 Tage lang puffert der Stream. Ein Ereignis gilt erst als zugestellt, wenn alle Ausgaben es geschrieben haben, sodass ein Ausfall des Collectors die Zustellung verzögert, aber keinen Datensatz kostet. Weil die Dienste im Hintergrund schreiben, wird kein Request durch das Audit-Log langsamer.

Eingeschaltet wird das Log mit `OC_AUDIT_ENABLED=true` und `OC_ADD_RUN_SERVICES=audit`; ohne diese Einstellung läuft das bisherige Log unverändert weiter, ist aber abgekündigt. Bei der Einführung hängt viel an der Client-Adresse. OpenCloud übernimmt sie aus `X-Forwarded-For` nur von vertrauenswürdigen Reverse Proxies, standardmäßig aus privaten Netzen. Steht der Reverse Proxy in einem öffentlichen Netz, etwa bei einem CDN oder hinter dem Load Balancer eines Cloud-Anbieters, gehören seine Adressen in `PROXY_TRUSTED_PROXIES`. Sonst scheint jede Anmeldung im SIEM von derselben Adresse zu kommen. Die Frage, von wo aus jemand gehandelt hat, bliebe dann unbeantwortet.

Abgedeckt sind im ersten Schritt Anmeldung, Dateien, Shares, Links, Spaces, Benutzer, Gruppen und Rollen. App- und Gast-Tokens, Kopien, gelöschte Versionen, Malware-Funde, Einstellungen und CLI-Befehle folgen, zusammen mit Anleitungen für die Anbindung gängiger SIEM-Systeme.

## Quellen

- [feat: new audit log](https://github.com/opencloud-eu/opencloud/pull/3864), GitHub
- [fix: audit log follow-ups from the review](https://github.com/opencloud-eu/opencloud/pull/4141), GitHub
- [Audit service README](https://github.com/opencloud-eu/opencloud/blob/main/services/audit/README.md), GitHub
- [ADR 0006: Audit Logging](https://github.com/opencloud-eu/opencloud/blob/main/docs/adr/0006-audit-logging.md), GitHub
