---
date: 2025-08-24
title: "Die Datenbank war die größte Störquelle"
kicker: "OpenCloud auf der FrOSCon"
description: "Ein FrOSCon-Vortrag zu OpenCloud zeigt an früheren Irrtümern, etwa der Datenbank als größter Störquelle, woran sich Stabilität wirklich erkennen lässt."
categories: [Tech, PM, Open Source]
slug: die-datenbank-war-die-groesste-stoerquelle
---

Die häufigste Frage an ein neues Softwareprodukt lautet nicht, was es kann, sondern ob man es bereits produktiv einsetzen darf. Hinter der Frage steckt eine vernünftige Faustregel, nach der junge Software instabil ist, weil sie ihre Fehler noch vor sich hat. Für Infrastruktur, auf der die Dateien einer Organisation liegen, ist diese Vorsicht berechtigt, denn ein Fehler in einer Dateiablage kostet nicht Komfort, sondern Daten.

Auf der FrOSCon in Sankt Augustin ging es am 16. August in einem Vortrag um eine File-Cloud, die erst seit einem guten halben Jahr unter eigenem Namen existiert. Die Ankündigung im Fahrplan setzte das Wort „neue“ in Anführungszeichen und versprach zu erklären, warum diese Filecloud auf viel Erfahrung beruht. Statt einer Funktionsliste bestand der Kern des Vortrags aus einer Reihe nummerierter Lehren, also aus einer Aufzählung von Dingen, die sich in früheren Jahren als falsch erwiesen hatten.

## Das Alter einer Codebasis

Die Antwort auf die Frage nach der Produktionsreife fiel im Vortrag entsprechend aus. Die Neuentwicklung begann 2019, angestoßen vom CERN, auf dessen Bedarf an anderer Technik die ersten Entwürfe zurückgehen. Die größte bekannte Installation läuft seit 2022 mit mehr als zwei Millionen Nutzern und 51 Petabyte Speicher. OpenCloud ist ein Fork dieser Codebasis, weshalb der neue Name über das Alter der Software wenig verrät. Das Argument ist nicht ungewöhnlich, viele Forks berufen sich auf die Geschichte ihres Ursprungs. Interessanter ist, was die Vortragenden aus dieser Geschichte machten, weil sie Erfahrung nicht als Dauer der Entwicklung darstellten, sondern als Liste konkreter Irrtümer.

Gerhard Wohland unterscheidet in seinen „Denkwerkzeugen der Höchstleister“ zwischen Fehlern und Irrtümern. Ein Fehler ist die Abweichung von einem bekannten Soll, aus der man nichts Neues lernt, weil man das Soll bereits kannte. Ein Irrtum ist eine Annahme, die sich als falsch herausstellt. Nur aus Irrtümern entsteht nach Wohland neues Wissen. Die Lehren aus dem Vortrag gehören fast alle zur zweiten Sorte. Es waren Annahmen, die über Jahre plausibel erschienen und erst im Betrieb ihre Folgen zeigten.

## Die Datenbank als Störungsquelle

Das deutlichste Beispiel betrifft eine Entscheidung, die in klassischen File-Clouds kaum jemand in Frage stellt. Beim Hochladen wird eine Datei in zwei Teile zerlegt: Der Inhalt landet im Speicher, die Metadaten wie Name, Pfad, Änderungszeit und Freigaben landen in einer Datenbank, weil dort schnell auf sie zugegriffen werden kann. Das ist eine Arbeitsteilung, die auf den ersten Blick nur Vorteile hat. Auf die Frage, welche Komponente in vielen Jahren Betrieb von PHP-basierten File-Clouds die meisten Probleme verursacht habe, gab es im Vortrag trotzdem einen klaren Gewinner: die Datenbank. Mit zwei Orten der Wahrheit entsteht ein sogenanntes Split-Brain-Problem. Weichen Datenbank und Speicher voneinander ab, ist die betroffene Datei aus Sicht der Anwendung verloren, obwohl ihr Inhalt noch auf der Festplatte liegt.

Die Konsequenz bestand darin, die Metadaten direkt am Speicher abzulegen. Eine Datenbank gibt es weiterhin, aber nur noch als Zwischenspeicher, der sich bei Verlust neu aufbauen lässt. Der Speicher ist damit die einzige Quelle der Wahrheit. Die Folgen reichen weiter als bis zur Fehlervermeidung. Wer eine File-Cloud ohne persistente Datenbank betreibt, braucht keine Spezialisten für replizierte Datenbankcluster. Die Gesamtkosten wachsen dann mit der Last annähernd linear, während sie bei der alten Architektur ab einem gewissen Punkt stark anstiegen. Auch die Datensicherung ändert ihren Charakter. Datenbank und Dateisystem synchron zu sichern, sei faktisch unmöglich, hieß es im Vortrag, weshalb ein Rest an Unsicherheit bei jeder Rücksicherung blieb. Liegt alles im Dateisystem, genügt ein Snapshot, aus dem sich eine einzelne Datei wiederherstellen lässt, indem man sie zurückkopiert.

## Fehler, die Nutzer betreffen

Nicht alle Lehren waren technischer Natur. Eine betraf Dateifreigaben, wie sie lange üblich waren. Wer ein Projekt beginnt, legt die Dateien in seinem persönlichen Ordner ab und teilt sie mit Kolleginnen. Verlässt diese Person die Organisation, verschwinden mit ihrem Konto auch die geteilten Dateien, auf die sich andere verlassen hatten. Im Vortrag wurde das als Datenverlust bezeichnet, der bei klassischen Freigaben früher oder später zwangsläufig eintritt, zusammen mit verworrenen Freigabestrukturen, die nach einigen Jahren niemand mehr durchschaut. Die Antwort sind Bereiche, die der Organisation gehören, mit mehreren Verantwortlichen und einem eigenen Speicherkontingent, sodass Projektdaten nicht mehr am Konto einer einzelnen Person hängen.

Eine andere Lehre stammt aus einer Schule. Eine Lehrerin verteilt digital Arbeitsblätter, worauf im Klassenzimmer Hände hochgehen, weil bei einigen nichts angekommen ist. Die Schülerinnen hätten die Seite neu laden müssen, was auf einem Tablet niemand tut. Für Entwickler ist das Neuladen ein Reflex, für alle anderen existiert es nicht. Seitdem schickt der Server Änderungen von sich aus an den Browser.

## Was Erfahrung von Neuheit unterscheidet

Softwarehersteller beschreiben neue Versionen fast immer als Liste hinzugekommener Funktionen. Für ein Produkt, das Stabilität verspricht, ist diese Form der Beschreibung wenig aussagekräftig, weil Stabilität vor allem aus dem entsteht, was nicht mehr passiert. Eine Liste von Funktionen sagt nichts darüber, ob ein System nach drei Jahren Betrieb noch konsistent ist. Eine Liste von Irrtümern, die man nicht wiederholt, sagt darüber deutlich mehr, weil sie zeigt, wo die Entwickler die Grenzen ihrer früheren Annahmen kennengelernt haben.

Diese Form der Kommunikation hat allerdings ihre Bedingungen. Sie verlangt ein Team, das lange genug zusammengeblieben ist, um die Folgen seiner eigenen Entscheidungen zu erleben, in einer Organisation, die solche Erfahrungen nicht mit einem Personalwechsel verliert. Der Fork hat genau das ermöglicht, weil die Menschen, die die Fehler gemacht hatten, die Codebasis unter neuem Namen weiterentwickeln konnten. Ein Neuanfang mit einem fremden Team hätte vermutlich dieselben Irrtümer ein zweites Mal hervorgebracht.

Für Käufer und Betreiber ergibt sich daraus eine bessere Frage als die nach dem Alter einer Software. Sie können fragen, welche Fehler der Hersteller in den vergangenen Jahren erlebt hat und was er daraufhin weggelassen oder umgebaut hat. Wer darauf mit einer Roadmap antwortet, hat die Frage nicht verstanden. Wer mit einer Liste von Irrtümern antwortet, hat vermutlich mehr gelernt, als jede Funktionsübersicht zeigen könnte.

## Quellen

- [Lecture: OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://programm.froscon.org/2025/events/3287.html) (Fahrplan mit Abstract, Samstag 10:00, HS 6, Tobias Baader und Klaas Freitag), FrOSCon 2025, 2025-08-16
- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud) (Videoaufzeichnung: Codebasis seit 2019, Installation mit zwei Millionen Nutzern und 51 Petabyte, Datenbank als häufigste Störungsquelle, Metadaten am Speicher, Backup per Snapshot, Freigaben und Spaces, Neuladen im Klassenzimmer), media.ccc.de, 2025-08-16
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Fehler und Irrtum S. 103 bis 104), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
