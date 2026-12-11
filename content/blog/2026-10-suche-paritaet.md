---
draft: true # temporär ausgeblendet
date: 2026-10-09
title: "Ultraperformante Dateisuche mit Bleve und OpenSearch"
kicker: "OpenCloud Feature Drop · Suche"
description: "OpenCloud bringt mit Bleve einen eingebauten Suchindex mit und unterstützt für große Installationen OpenSearch. Bis 7.x lieferten beide für dieselbe Anfrage oft unterschiedliche Treffer. Seit 8.0.0 läuft jede Suchanfrage in über 300 Testfällen gegen beide Engines, mehr als 50 Fehler sind behoben und ein offener Bericht im Code zeigt, was die Suche kann. Dazu kommt eine Korrektur, die beim Löschen oder Verschieben eines Ordners mit 100.000 Dateien den Speicherbedarf von Bleve von 1,2 GB auf 133 MB senkt."
teaser: "Über 300 Testfälle, mehr als 50 behobene Fehler: Seit OpenCloud 8.0.0 liefern Bleve und OpenSearch für dieselbe Anfrage dieselben Treffer."
themen: [OpenCloud, Tech]
image: images/posts/suche-paritaet.svg
slug: suche-paritaet
aliases: [/2026/10/suche-paritaet/, /2026/09/suche-paritaet/]
---

Eine kleine Organisation startet OpenCloud mit dem, was ohne weitere Dienste mitkommt: Bleve, ein Suchindex, der im selben Prozess läuft wie der Rest. Wächst die Installation, kommt OpenSearch dazu, als eigener Dienst mit Clustering und Replikation. Der Wechsel soll Betrieb und Skalierung ändern, nicht das, was Menschen finden. Wer gestern mit `report` die Datei `Report.txt` gefunden hat, soll sie auch morgen finden.

Bis 7.x war das nicht so. Beide Engines übersetzen die Suchsprache KQL in ihre eigenen Abfragen und diese Übersetzungen waren über die Zeit auseinandergelaufen. Je nach Engine fehlten Treffer oder es gab einen Fehler.

## Unterschiedliche Treffer je Engine

Der Pull Request, mit dem 8.0.0 die beiden Engines angleicht, beginnt mit einer Tabelle. Ein Auszug:

| Anfrage | Bleve vorher | OpenSearch vorher | beide seit 8.0.0 |
|---|---|---|---|
| `report` | nichts | nichts | `Report.txt` |
| `new` | nichts | `new-folder` | `new-folder` |
| `name:"*übung*"` | `Übung.txt` | nichts | `Übung.txt` |
| `title:quarterly` | nichts | nichts | `q1.html` |
| `path:"./parent"` | nur `parent` | `parent`, `child.pdf` | `parent`, `child.pdf` |
| `type:file` | nichts | Fehler 400 | jede Datei |
| `size>100` | nichts | nichts | nach Größe gefiltert |

Ähnlich sah es bei Groß- und Kleinschreibung in Feldnamen und Werten aus (`type:File`, `hidden:TRUE`), bei `?` als Platzhalter, beim abschließenden Schrägstrich im Pfad und bei verneinten Gruppen in Bleve. Die Release Notes zählen für 8.0.0 mehr als 50 behobene Suchfehler, einige davon von Kunden gemeldet.

3 Bereiche fallen besonders auf. Die Suche im Pfad, also alles unterhalb eines Ordners, liefert in beiden Engines den Ordner und seinen Inhalt. Pfade unterscheiden in beiden Engines gleichermaßen Groß- und Kleinschreibung: `./Documents`, `./documents` und `./DOCUMENTS` sind 3 verschiedene Ordner und wer `Documents` löscht oder verschiebt, nimmt im Index auch dessen Inhalt mit.

Der dritte Bereich ist Chinesisch. Ein Nutzer meldete im August, dass OpenSearch unter 7.4.0 chinesische Begriffe nicht fand, englische dagegen schon. Chinesisch kennt keine Leerzeichen zwischen Wörtern, OpenSearch zerlegt den Text deshalb in einzelne Schriftzeichen und die Abfragen aus KQL passten nicht dazu. Seit 8.0.0 finden beide Engines `报告.txt` über den Namen und über Begriffe im Inhalt. Eine Grenze nennen die Entwickler selbst: Im Inhalt funktioniert ein Platzhalter neben einem einzelnen Zeichen, `Content:销*` findet also etwas, `Content:*销售*` mit 2 Zeichen dagegen nicht.

## Parity-Tests für Bleve und OpenSearch

Damit die Engines nicht wieder auseinanderlaufen, gibt es seit 8.0.0 eine Paritäts-Testreihe. Ein Testfall beschreibt Beispieldateien, eine KQL-Anfrage und das erwartete Ergebnis, ohne eine Engine zu nennen. Die Testreihe lässt jeden Fall gegen Bleve und gegen eine echte OpenSearch-Instanz im Container laufen und vergleicht die Antworten. Abgedeckt sind Namen, Endungen, Tags, Titel, Inhalt, chinesische Texte, Pfade, Größen und Datumsbereiche, aber auch Abläufe wie Löschen, Wiederherstellen, Verschieben und endgültiges Entfernen. Über 300 Fälle sind es. Sie ersetzen mehr als 90 Prozent der bisher doppelt gepflegten Tests je Engine, rund 200 Fälle sind neu.

Weicht eine Engine bewusst ab, muss das im Testfall stehen. Hört die Abweichung auf, schlägt der Test fehl, bis jemand den Vermerk entfernt. Jede Verhaltensänderung zeigt sich so im Diff als entfernte Ausnahme. Als die Testreihe zum ersten Mal gegen den damaligen Stand lief, listete sie 73 bekannte Abweichungen. Im Bericht zu 8.0.0 steht keine mehr.

Der Bericht ist eine Markdown-Datei im Suchpaket, `services/search/pkg/parity/README.md`, die die Testreihe selbst schreibt. Ist sie veraltet, schlägt die Testreihe fehl. Für jeden Fall steht dort die Anfrage, das erwartete Ergebnis und was Bleve und OpenSearch geantwortet haben. Wer wissen will, ob `name:"Rep*rt.txt"` oder `path:"./parent/"` etwas findet, kann dort nachsehen, statt es auszuprobieren. So dient der Bericht zugleich als Dokumentation der Suche.

{{< figure src="/images/posts/suche-paritaet/parity-bericht.png" width="1000" alt="Auf GitHub gerenderter Bericht „Engine parity“: Einleitung, die Beispieldateien der Gruppe „name“ und eine Tabelle mit den Spalten Case, Query, expected, bleve, OpenSearch und same?, in der alle Zeilen ein grünes Häkchen haben." caption="Der Paritätsbericht im Tag v8.0.0, wie GitHub ihn anzeigt: pro Testfall Anfrage, Erwartung und die Antwort beider Engines." >}}

## Weniger Speicher für Bleve

Ein Nutzer mit dem Kürzel n-at-han-k fand Anfang September auf seiner Installation unter 7.5.0 die wahrscheinliche Ursache für Abstürze, die andere schon länger beobachtet hatten, unter anderem nach dem Leeren eines großen Papierkorbs. Der Kernel hatte den Prozess an einem Tag 112-mal wegen Speichermangels beendet. Die Speicheranalyse mit pprof zeigte, dass ein gewöhnliches Löschen eines Ordners 2,24 von 2,29 GB Speicher in einer einzigen Abfrage hielt.

Wird ein Ordner gelöscht, verschoben, wiederhergestellt oder endgültig entfernt, sucht der Suchdienst alle Einträge darunter. Bleve speicherte den Pfad als ein einziges Stichwort und musste dafür eine Platzhalterabfrage auflösen, mit einem eigenen Suchobjekt pro Datei im Ordner, alle gleichzeitig im Speicher. Die gleiche Abfrage steckte in der Suche innerhalb eines Ordners und hinter `path:`. n-at-han-k schickte einen Pull Request mit einer Begrenzung und einem Benchmark. Dominik Schmidt griff die Analyse auf und behob die Ursache. Seit 8.0.0 zerlegt Bleve jeden Pfad in seine übergeordneten Ordner, `./a/b.txt` in `.`, `./a` und `./a/b.txt`, wie OpenSearch es mit `path_hierarchy` schon tat. Damit genügt eine einzige Abfrage. Gemessen an der Speicherspitze beim Nachschlagen von 100.000 Dateien in einem Ordner sank der Bedarf von 1.217 MB auf 133 MB. n-at-han-k testete die Änderung auf seiner Installation.

Seit 8.1.0 arbeiten Löschen, Verschieben, Wiederherstellen und endgültiges Entfernen den Ordner außerdem in Abschnitten von 20.000 Einträgen ab, statt alle auf einmal zu sammeln. Bei 100.000 Dateien sinkt die Spitze damit weiter auf 19 MB.

Wichtig ist das, weil ein Speicherabsturz von Bleve den ganzen Prozess beendet. In der Docker-Installation läuft NATS im selben Container und ein abgebrochener Schreibvorgang kann dort Daten beschädigen.

## Reindex beim Update auf 8.0.0

Die Korrekturen ändern, wie Dateien im Index liegen. 8.0.0 legt deshalb einen neuen, versionierten Index an, bei Bleve `bleve-v5` neben dem alten Verzeichnis `bleve`. Der alte bleibt unberührt, bis man ihn entfernt. Der neue ist zunächst leer, neue Änderungen landen sofort darin, vorhandene Dateien erst nach einem Neuaufbau:

```bash
docker compose exec opencloud opencloud search index --all-spaces --force-rescan --insecure
```

Der Dienst läuft währenddessen weiter. Beim Start vergleicht der Suchdienst jetzt außerdem das Schema des vorhandenen Index mit dem im Code. Neue Felder ergänzt er, eine unverträgliche Änderung ohne neue Indexversion lehnt er ab, statt mit einem unpassenden Index falsche Treffer zu liefern.

Für Installationen mit dem Helm-Chart von OpenCloud übernimmt das Chart den Umstieg: Vor dem Update prüft ein Hook, ob sich die Zuordnung im OpenSearch-Index ändert, und legt den neuen Index an, nach dem Update stößt ein zweiter Hook den Neuaufbau für alle Spaces an. Solange ein echter Neuaufbau läuft, ist die Instanz derzeit nicht erreichbar. Das zu vermeiden, braucht laut Release Notes Änderungen in OpenCloud selbst.

Was nach 8.1.0 an der Suche dazukam, also Tags in der Suche und begrenzter Speicher beim Neuaufbau großer Indizes, steht in einem eigenen Beitrag.

## Quellen

- [Release v8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub
- [Release v8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub
- [fix(search): make openSearch and bleve behave the same](https://github.com/opencloud-eu/opencloud/pull/3408), GitHub
- [test(search): engine parity suite for bleve and opensearch](https://github.com/opencloud-eu/opencloud/pull/3418), GitHub
- [test(search): fail the parity suite when the committed matrix is stale](https://github.com/opencloud-eu/opencloud/pull/3423), GitHub
- [test(search): cover chinese search in the parity suite](https://github.com/opencloud-eu/opencloud/pull/3435), GitHub
- [OpenSearch does not support Chinese search](https://github.com/opencloud-eu/opencloud/issues/3430), GitHub
- [feat(search): check the index schema on startup and refuse breaking changes](https://github.com/opencloud-eu/opencloud/pull/3197), GitHub
- [fix(search): bound memory of the bleve descendant lookup](https://github.com/opencloud-eu/opencloud/pull/3485), GitHub
- [fix(search): hierarchy tokenizer for bleve path fields](https://github.com/opencloud-eu/opencloud/pull/3510), GitHub
- [refactor(search): stream bleve descendants](https://github.com/opencloud-eu/opencloud/pull/3495), GitHub
- [OpenCloud process grows to ~6 GB anonymous RSS](https://github.com/opencloud-eu/opencloud/issues/3469), GitHub
- [Engine parity (Bericht, Stand v8.0.0)](https://github.com/opencloud-eu/opencloud/blob/v8.0.0/services/search/pkg/parity/README.md), GitHub
- [Upgrading to OpenCloud 8.x.x](https://docs.opencloud.eu/docs/admin/maintenance/upgrade/upgrade-8.x.x), OpenCloud Docs
