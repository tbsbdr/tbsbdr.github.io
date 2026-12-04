---
date: 2026-10-22
title: "Updates ohne Changelog-Studium: Betrieb von OpenCloud"
kicker: "OpenCloud · Betrieb"
description: "Zwischen 6.2.0 und 8.1.0 hat OpenCloud mehrere Umbauten bekommen, die Daten auf dem Server umstellen. Die Migrationen laufen beim ersten Start selbst und melden ihren Fortschritt im Log. Neu sind Werkzeuge, mit denen sich PosixFS-Speicher und Suchindex prüfen und neu aufbauen lassen, ein Banner für Ankündigungen an alle Nutzer und Prometheus-Metriken für die Graph-API. Wer den Helm-Chart nutzt, bekommt Theming und eine automatische Migration des Suchindex dazu."
themen: [OpenCloud, Tech]
image: images/posts/betrieb.svg
slug: betrieb
---

Ein Update ist für viele Betreiber der heikelste Moment im Jahr. Wer OpenCloud nebenher für einen Verein oder ein kleines Büro betreut, hat keine Testumgebung und keinen Kollegen, der das Changelog gegenliest. Wer eine große Installation betreibt, hat beides, aber Millionen Dateien und Tausende Spaces, an denen jede Migration länger dauert als gedacht. Beide wollen dasselbe: Das Update soll durchlaufen, man soll sehen können, was gerade passiert, und wenn etwas nicht stimmt, braucht man ein Werkzeug, das den Fehler findet. Die Rolling Releases von Mai bis Oktober 2026 haben an diesen Stellen gearbeitet.

## Automatische Migrationen beim Start

Zwei Umbauten in diesem Zeitraum haben gespeicherte Daten verändert, und beide erledigen das beim ersten Start selbst. Mit 6.2.0 hat sich das Schlüsselformat des ID-Caches im PosixFS-Treiber geändert. Bisher lagen dort Pfade als lange Liste, sodass beim Löschen oder Verschieben eines Ordners die ganze Liste durchsucht werden musste. Jetzt bildet der Schlüssel die Ordnerstruktur ab, und alle Einträge unterhalb eines Ordners lassen sich gezielt abfragen. Beim Update wird der Cache neu aufgebaut. Je nach Größe des Speichers dauert das laut Release Notes bis zu einigen Minuten, in denen einzelne Spaces noch nicht erreichbar sind.

Größer war der Schritt in 7.0.0. Space-Mitgliedschaften werden seitdem wie Freigaben im Share-Manager gespeichert. Beim ersten Start überträgt der Dienst `sharing` die vorhandenen Mitgliedschaften in das neue Format. Solange das läuft, lassen sich keine Mitglieder ändern und keine Spaces anlegen oder löschen, und die Mitgliederlisten können unvollständig sein. Lesen und Arbeiten geht weiter. Mit `SHARING_LOG_LEVEL=info` oder `OC_LOG_LEVEL=info` schreibt der Dienst den Fortschritt ins Log und meldet am Ende, dass die Migration fertig ist. Wird sie unterbrochen, setzt sie beim nächsten Start wieder an. Das Update verlangt außerdem eine Änderung an der Konfiguration, die `opencloud init --diff` als Patch erzeugt; die Upgrade-Anleitung beschreibt die Schritte.

In 7.0.0 wurden allerdings Spaces übersprungen, die zum Zeitpunkt der Migration deaktiviert waren. 7.1.0 hat die Migration deshalb ein zweites Mal gestartet. Seit 8.0.0 überspringt eine frische Installation die Wartezeit der Migration beim Start ganz, weil es dort nichts zu migrieren gibt.

## CLI: prüfen, reparieren, neu indizieren

Wer Dateien direkt auf dem Dateisystem ablegt oder einen Speicher aus einem Backup zurückholt, braucht Werkzeuge, die den Zustand von OpenCloud mit dem Dateisystem abgleichen. Für den PosixFS-Treiber gibt es seit 7.1.0 `opencloud posixfs scan`, der neue Dateien erfasst und den ID-Cache aktualisiert. Den Befehl `opencloud posixfs consistency` gab es schon vorher; seit 7.4.0 prüft er zusätzlich Dateigröße und Prüfsummen. Beide Befehle lassen sich auf einen Space, einen Ordner oder eine Datei beschränken, statt immer den ganzen Speicher zu durchlaufen. Falsche Prüfsummen berechnet die Konsistenzprüfung nur mit `--fix-checksums` neu, weil sie dafür jede Datei lesen muss. In 8.1.0 kam `opencloud posixfs index` hinzu, der Spaces von der Platte wieder in die internen Indizes einträgt. Laut Pull Request ist das nach dem Zurückspielen eines Spaces aus einem Backup nötig.

Für den Suchindex hat 7.4.0 den Befehl `opencloud search index --all-spaces` überarbeitet. Er indiziert jetzt mehrere Spaces gleichzeitig, standardmäßig drei, einstellbar über `SEARCH_REINDEX_MAX_CONCURRENCY`. Während er läuft, zählt er die fertigen Spaces mit, protokolliert erfolgreiche und fehlgeschlagene und lässt sich mit Strg+C abbrechen. Die alte Grenze von zehn Minuten sollte damit fallen, wurde aber erst in 8.0.1 tatsächlich entfernt. Das war rechtzeitig, denn 8.0.0 verlangt nach dem Update einen vollständigen Neuaufbau des Index; mehr dazu im Beitrag über die Suche. Seit 8.1.0 werden Spaces, die während des Reindex deaktiviert waren, nachgeholt, sobald sie wieder aktiviert werden.

## Banner für alle Nutzer

Wenn ein Update ansteht oder der Suchindex neu aufgebaut wird, sollten die Nutzer davon erfahren. Bisher ging das nur per Rundmail. Seit 7.4.0 gibt es in den Admin-Einstellungen unter „General“ einen Ankündigungsbanner. Admins tragen einen kurzen Text ein, optional einen längeren Text mit Markdown, der sich per Klick in einem Dialog öffnet, sehen eine Vorschau und schalten den Banner ein oder aus. Alle Nutzer sehen ihn über der oberen Leiste, und zwar bereits auf der Anmeldeseite, damit sich zum Beispiel ein ausgefallener Login-Anbieter ankündigen lässt. Deshalb gehören keine vertraulichen Angaben hinein. Gespeichert wird die Ankündigung zentral im Server, sodass keine Konfigurationsdatei angepasst werden muss.

{{< klickstrecke "Eine Wartung ankündigen" >}}

{{< schritt src="/images/posts/betrieb/banner-1-formular.png" alt="Admin-Einstellungen, Bereich „Announcement banner“: Kurztext „Maintenance on Saturday, 8–10 am: OpenCloud will not be available.“, darunter ein Editor mit dem längeren Text, unten der eingeschaltete Schalter „Show banner“ und die Knöpfe „Preview“ und „Save“." >}}Unter „General“ den Kurztext und optional einen längeren Text mit Markdown eintragen, dann „Show banner“ einschalten.{{< /schritt >}}

{{< schritt src="/images/posts/betrieb/banner-2-nutzer.png" alt="Gelber Streifen über der oberen Leiste mit dem Kurztext, rechts „Details“ und ein Schließen-Kreuz." >}}Alle Nutzer sehen den Banner über der oberen Leiste.{{< /schritt >}}

{{< schritt src="/images/posts/betrieb/banner-3-details.png" alt="Dialog „Announcement“ mit dem Kurztext als Überschrift und dem formatierten längeren Text." >}}„Details“ öffnet den längeren Text in einem Dialog (OpenCloud 8.1.0).{{< /schritt >}}

{{< /klickstrecke >}}

Ebenfalls in 7.4.0 kam eine Space-Rolle zum Ansehen mit Versionen (in der Oberfläche ebenfalls „Can view“, mit der Beschreibung „View and download including the history.“): Mitglieder dürfen Dateien eines Spaces ansehen und herunterladen und zusätzlich die Versionen einsehen. Sie ist wie die vergleichbaren Rollen für Freigaben aus 7.3.0 ab Werk ausgeschaltet. Wer sie anbieten will, nimmt ihre ID `3de465fc-6e17-4839-8b8a-a77cc497878b` in die Liste `GRAPH_AVAILABLE_ROLES` auf, muss dort dann aber alle gewünschten Rollen aufführen.

In 8.1.0 sind die Admin-Einstellungen im Alltag handlicher geworden. Die Suche findet Nutzer auch über Benutzernamen und E-Mail-Adresse, die Detailansicht zeigt den belegten Speicher, die Bearbeitungsdialoge für Nutzer und Gruppen sind neu gestaltet, und „Login allowed“ ist ein Schalter. Die gewählte Sortierung der Tabellen bleibt erhalten.

{{< figure src="/images/posts/betrieb/nutzer-bearbeiten-vorher-8.0.png" width="360" alt="Bearbeitungsdialog eines Nutzers in OpenCloud 8.0.0, die Anmeldung als Auswahlfeld „Login“ mit dem Wert „Allowed“." caption="Vorher (8.0.0): „Login“ ist ein Auswahlfeld." >}}

{{< figure src="/images/posts/betrieb/nutzer-bearbeiten-nachher-8.1.png" width="360" alt="Bearbeitungsdialog eines Nutzers in OpenCloud 8.1.0, gegliedert in „Profile“ und „Access“, mit dem Schalter „Login allowed“." caption="Nachher (8.1.0): neu gegliedert, „Login allowed“ ist ein Schalter." >}}

## Kubernetes: Metriken und Rollouts

Für größere Installationen hat 8.0.0 dem Graph-Dienst Prometheus-Metriken mitgegeben. Gemessen werden die Dauer eingehender HTTP-Anfragen nach Pfad und Statuscode, die Zahl gleichzeitiger Anfragen, die Dauer ausgehender LDAP-Operationen und die Aufrufe des Identity-Backends, jeweils als Histogramm. Damit lassen sich Fehlerquoten, Perzentile und langsame LDAP-Server in Grafana sichtbar machen. Ab Werk sind diese Metriken ausgeschaltet, weil der Aufwand zur Laufzeit noch nicht gemessen ist. Eingeschaltet werden sie mit `GRAPH_HTTP_METRICS_DISABLE=false`, `GRAPH_LDAP_METRICS_DISABLE=false` und `GRAPH_IDENTITY_BACKEND_METRICS_DISABLE=false`. Abgerufen werden sie wie bei den anderen Diensten über den Debug-Endpunkt, beim Graph-Dienst standardmäßig `127.0.0.1:9124`. Mit `GRAPH_HTTP_DISABLE` und `GRAPH_EVENTS_DISABLE_CONSUMER` lassen sich außerdem Instanzen betreiben, die nur Anfragen beantworten oder nur Ereignisse verarbeiten. Laut Release Notes sollen andere Dienste nach diesem Muster folgen.

Zwei Neuerungen aus den Release Notes von 8.0.0 betreffen den Helm-Chart von OpenCloud. Ein eigenes Theme lässt sich dort als Container-Image aus einer beliebigen, auch privaten Registry einbinden; ein Sidecar kopiert es vor dem Start in den OpenCloud-Container. Und der Chart übernimmt die Migration des Suchindex selbst: Ein Hook vor dem Update prüft, ob sich das Schema des OpenSearch-Index ändert, und legt den neuen Index an, ein Hook danach stößt den Neuaufbau für alle Spaces an. Die Release Notes nennen eine Einschränkung: Solange ein echter Neuaufbau läuft, ist die Instanz derzeit nicht erreichbar.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/261b9b475c4e896eb94bbe6d76e25b4f6ff701ee/SCOPE.md), GitHub, 2026-12-04
- [Release 6.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.2.0), GitHub, 2026-12-04
- [Release 7.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.0.0), GitHub, 2026-12-04
- [Release 7.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.1.0), GitHub, 2026-12-04
- [Release 7.4.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.4.0), GitHub, 2026-12-04
- [Release 8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub, 2026-12-04
- [Release 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-12-04
- [Fix performance issue by changing the key format of the id cache in posix fs](https://github.com/opencloud-eu/reva/pull/602), GitHub, 2026-12-04
- [Persist space memberships in share manager](https://github.com/opencloud-eu/opencloud/pull/2760), GitHub, 2026-12-04
- [Migrate disabled spaces](https://github.com/opencloud-eu/reva/pull/649), GitHub, 2026-12-04
- [Upgrade 7.x.x](https://github.com/opencloud-eu/docs/blob/main/docs/admin/maintenance/upgrade/production/upgrade-7.x.x.md), GitHub, 2026-12-04
- [Add a "posixfs scan" command](https://github.com/opencloud-eu/opencloud/pull/2789), GitHub, 2026-12-04
- [Extend posixfs consistency check](https://github.com/opencloud-eu/opencloud/pull/3220), GitHub, 2026-12-04
- [add posixfs index command](https://github.com/opencloud-eu/opencloud/pull/3068), GitHub, 2026-12-04
- [Reindex spaces concurrently](https://github.com/opencloud-eu/opencloud/pull/3207), GitHub, 2026-12-04
- [Improve reindex command](https://github.com/opencloud-eu/opencloud/pull/3213), GitHub, 2026-12-04
- [Remove the timeout when reindexing spaces](https://github.com/opencloud-eu/opencloud/pull/3543), GitHub, 2026-12-04
- [Reindex disabled spaces once they get enabled again](https://github.com/opencloud-eu/opencloud/pull/3579), GitHub, 2026-12-04
- [feat: add announcement banner](https://github.com/opencloud-eu/opencloud/pull/3189), GitHub, 2026-12-04
- [Announcement Banner](https://github.com/opencloud-eu/docs/blob/main/docs/admin/configuration/web-interface/announcement-banner.md), GitHub, 2026-12-04
- [feat: add space viewer with versions role](https://github.com/opencloud-eu/opencloud/pull/2961), GitHub, 2026-12-04
- [chore(graph): disable HTTP or eventhandlers by configuration](https://github.com/opencloud-eu/opencloud/pull/3293), GitHub, 2026-12-04
