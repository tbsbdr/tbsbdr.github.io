---
date: 2025-09-04
title: "Bleve für alle, OpenSearch für die Großen"
kicker: "OpenCloud · Skalierung"
description: "Wer große Datenmengen in OpenCloud kopiert oder Spaces mit Hunderten Mitgliedern betreibt, stieß im Frühjahr 2025 auf Dauerlast und lange Ladezeiten. Zwischen 2.3.0 und 3.4.0 wurde an diesen Stellen gearbeitet: Das activitylog puffert seine Schreibzugriffe und lässt sich mit mehreren Instanzen betreiben, Space-Listen laden die Mitglieder nicht mehr mit, Suche und Postprocessing liefern Metriken, und die Suche indexiert in Batches. Seit 3.4.0 lässt sich zudem ein externes OpenSearch anbinden; Bleve bleibt der Standard."
themen: [OpenCloud, Tech]
image: images/posts/skalierung.svg
slug: skalierung
---

Im April 2025 meldete ein Betreiber, dass sein OpenCloud nach dem Kopieren größerer Datenmengen Tage lang einen CPU-Kern voll auslastete. Andere bestätigten das Bild: rund 200 GB direkt ins Dateisystem kopiert, acht Kerne stundenlang beschäftigt, ein Log, das im Sekundentakt weiterlief. Das Issue ist ein guter Ausgangspunkt für diesen Rückblick, weil es zeigt, worauf es im Betrieb ankommt. Ein System mit wenigen Dateien und Nutzern verhält sich anders als eines mit Millionen Dateien und Spaces, in denen Hunderte Menschen arbeiten. Wer OpenCloud betreibt, soll davon möglichst wenig merken. Ein großer Import sollte ohne Sonderwissen gelingen, und wenn etwas hängt, braucht man Messwerte statt Vermutungen.

## Das activitylog macht keine Dauerlast mehr

Die Ursache fand sich im Dienst `activitylog`, der für jede Datei und jeden Ordner die Aktivitäten speichert, die in der Seitenleiste erscheinen. Für jedes Ereignis ermittelte er die übergeordneten Ordner per Abfrage an den Speicher, und das immer wieder für dieselben Ordner. Außerdem lag pro Ressource eine Liste mit bis zu 6000 Einträgen als JSON im NATS-Key-Value-Store, die für jedes neue Ereignis vollständig gelesen und neu geschrieben wurde. Ein Profiling nach dem Kopieren von 50.000 kleinen Dateien zeigte, dass das activitylog etwa die Hälfte der CPU-Zeit beanspruchte, rund die Hälfte davon für das Umwandeln von JSON.

Seit 2.3.0 puffert der Dienst seine Schreibzugriffe und schreibt gesammelt, standardmäßig alle zehn Sekunden (`ACTIVITYLOG_WRITE_BUFFER_DURATION`, Standard `10s`). Die übergeordneten Ordner merkt er sich in einem Cache oder übernimmt sie direkt aus dem Ereignis, statt sie bei jedem Ereignis abzufragen. Die Listen speichert er im Format MessagePack statt JSON. Die Änderungen sind abwärtskompatibel. Der Preis: Eine neue Aktivität kann bis zu zehn Sekunden später in der Seitenleiste auftauchen.

Wer einen sehr großen Import plant, kann das activitylog weiterhin vorübergehend abschalten, mit `OC_EXCLUDE_RUN_SERVICES=activitylog`. Die Entwickler haben sich bewusst dagegen entschieden, den Dienst standardmäßig zu deaktivieren. Der Aktivitätenverlauf ist für Nutzer nützlich und soll auch bei großen Installationen funktionieren.

In 3.0.0 folgte der zweite Schritt. Bis dahin ließ sich das activitylog nicht gefahrlos auf mehrere Instanzen verteilen: Jede Instanz las die Liste einer Ressource, ergänzte sie und schrieb sie zurück, sodass Aktivitäten verloren gehen konnten, wenn zwei Instanzen gleichzeitig schrieben. Der Dienst speichert Aktivitäten jetzt in Teilstücken pro Ressource direkt in NATS. Damit können mehrere Instanzen nebeneinander laufen. Die Obergrenze pro Ressource ist jetzt einstellbar (`ACTIVITYLOG_MAX_ACTIVITIES`, Standard `6000`). Vorhandene Daten migriert der Dienst beim ersten Start automatisch in das neue Format; von Hand ist nichts zu tun.

## Space-Listen laden ohne alle Mitglieder

Das zweite Problem betraf Spaces mit vielen Mitgliedern. In einem Testsystem mit 600 Nutzern dauerte die Anfrage nach der Liste der eigenen Spaces 14 Sekunden. Der Server löste dafür bei jedem Space alle Mitglieder einzeln auf, obwohl die Weboberfläche die Mitgliederliste erst beim Öffnen eines Spaces gesondert abruft.

Seit 3.0.0 liefert die Graph-API die Berechtigungen eines Spaces beim Auflisten nicht mehr automatisch mit. In einer Messung mit einem Space mit 500 Mitgliedern sank die Dauer der Anfrage dadurch von etwa sieben Sekunden auf rund 200 Millisekunden. Wer die Berechtigungen weiterhin braucht, fordert sie ausdrücklich an, zum Beispiel mit `/graph/v1.0/me/drives?$expand=root($expand=permissions)`. Neu sind außerdem `$filter`, um nur Mitglieder ohne öffentliche Links zu erhalten, und `$count`, um nur die Zahl der Berechtigungen abzufragen. Weil sich damit das Verhalten der API ändert, stieg die Hauptversion auf 3. Eine Migration ist nicht nötig, aber eigene Skripte und Integrationen, die die Berechtigungen aus der Space-Liste lesen, müssen das `$expand` ergänzen.

Die Mitgliederliste eines einzelnen großen Spaces bleibt langsamer, weil der Server dafür jedes Mitglied auflösen muss. Die Grenze besteht auch nach 3.0.0.

## Sehen, was in der Warteschlange liegt

Nach einem großen Import stellt sich oft die Frage, ob OpenCloud noch arbeitet oder hängt. Viele Dienste verarbeiten Ereignisse aus NATS, darunter die Suche, die neue Dateien indexiert, und das Postprocessing, das Uploads nach dem Hochladen abschließt. Ab 3.2.0 geben beide Dienste Prometheus-Metriken unter `/metrics` an ihrer Debug-Adresse aus (`SEARCH_DEBUG_ADDR`, Standard `127.0.0.1:9224`, und `POSTPROCESSING_DEBUG_ADDR`, Standard `127.0.0.1:9255`). Dazu gehören die Zahl unverarbeiteter Ereignisse (`opencloud_search_events_unprocessed`, `opencloud_postprocessing_events_unprocessed`), ausstehende Bestätigungen und erneut zugestellte Ereignisse. Die Suche misst außerdem die Dauer von Suchanfragen und Indexierungen, das Postprocessing die Zahl laufender und abgeschlossener Vorgänge und deren Dauer. Wer diese Werte in ein vorhandenes Monitoring übernimmt, sieht, ob eine Warteschlange schrumpft oder wächst.

## Suche: schneller mit Bleve, verteilt mit OpenSearch

Standardmäßig nutzt die Suche Bleve, eine Suchbibliothek, die im OpenCloud-Prozess läuft und ihren Index im Dateisystem ablegt. Für die meisten Installationen passt das, weil kein zusätzlicher Dienst nötig ist. Seit 3.3.0 schreibt die Suche beim Indexieren eines ganzen Spaces, etwa mit `opencloud search index --all-spaces`, in Batches statt jedes Dokument einzeln. Der Pull Request nennt eine etwa 50-fache Beschleunigung beim Indexieren und Löschen. Die Batchgröße lässt sich mit `SEARCH_BATCH_SIZE` einstellen, Standard ist `500`.

Bleve hat eine Grenze: Der Index gehört genau einem Prozess, der ihn sperrt. Mehrere Instanzen der Suche, wie sie in Kubernetes für Hochverfügbarkeit üblich sind, kann es damit nicht geben. Deshalb bringt OpenCloud 3.4.0 eine Anbindung an ein externes OpenSearch mit. Indexierung und Suchanfragen laufen dann über OpenSearch, und mehrere OpenCloud-Instanzen können denselben Index nutzen. Die Anbindung übersetzt die Suchsprache KQL in OpenSearch-Abfragen, einschließlich Kurzformen wie Dokument, Bild oder PDF, und unterstützt Hervorhebungen im Treffer.

Standardmäßig ist OpenSearch aus. Eingeschaltet wird es mit `SEARCH_ENGINE_TYPE=open-search` und der Adresse des Clusters in `SEARCH_ENGINE_OPEN_SEARCH_CLIENT_ADDRESSES`, bei Bedarf mit `SEARCH_ENGINE_OPEN_SEARCH_CLIENT_USERNAME`, `SEARCH_ENGINE_OPEN_SEARCH_CLIENT_PASSWORD` und `SEARCH_ENGINE_OPEN_SEARCH_CLIENT_CA_CERT`. Der Index heißt standardmäßig `opencloud-resource` (`SEARCH_ENGINE_OPEN_SEARCH_RESOURCE_INDEX_NAME`). Ein bestehender Bleve-Index wird nicht übernommen; nach dem Umstieg baut man den Index mit `opencloud search index --all-spaces` neu auf.

Zum Status in 3.4.0 gehört auch, was noch fehlt. Das Indexieren in Batches gilt nur für Bleve; die OpenSearch-Anbindung schreibt noch Dokument für Dokument. Die Dokumentation beschränkt sich auf die Umgebungsvariablen, und die Beschreibung von `SEARCH_ENGINE_TYPE` nennt `bleve` noch als einzigen Wert. Betrieb und Absicherung des OpenSearch-Clusters selbst liegen beim Betreiber. Wer nicht auf mehrere Instanzen der Suche angewiesen ist, bleibt am besten bei Bleve.

## Vor dem Update

Keine dieser Änderungen verlangt von Admins etwas, solange sie nichts ändern wollen: Die Migration des activitylogs läuft beim Start, die Batches sind eingeschaltet, Bleve bleibt Standard. Wer mehr will, hat neue Einstellungen und Messwerte. Und wer Skripte gegen die Graph-API betreibt, sollte vor dem Update auf 3.0.0 prüfen, ob sie die Berechtigungen aus der Space-Liste lesen.

## Quellen

- [Activitylog service creates endless load on the backend after uploading](https://github.com/opencloud-eu/opencloud/issues/716), GitHub, 2026-12-04
- [Reduce load caused by the activitylog service](https://github.com/opencloud-eu/opencloud/pull/842), GitHub, 2026-12-04
- [activitylog can not safely be scaled horizontally](https://github.com/opencloud-eu/opencloud/issues/918), GitHub, 2026-12-04
- [Make activitylog service scalable](https://github.com/opencloud-eu/opencloud/pull/941), GitHub, 2026-12-04
- [listing a space shared to many users takes too long](https://github.com/opencloud-eu/opencloud/issues/485), GitHub, 2026-12-04
- [do not automatically expand drive root permissions](https://github.com/opencloud-eu/opencloud/pull/495), GitHub, 2026-12-04
- [graph: Add support for counting permissions](https://github.com/opencloud-eu/opencloud/pull/989), GitHub, 2026-12-04
- [graph: Add $filter to only list (and/or count) member permissions](https://github.com/opencloud-eu/opencloud/pull/996), GitHub, 2026-12-04
- [Expose metrics for nats consumer queues length](https://github.com/opencloud-eu/opencloud/issues/1097), GitHub, 2026-12-04
- [Metrics](https://github.com/opencloud-eu/opencloud/pull/1242), GitHub, 2026-12-04
- [Improve indexing performance using batches](https://github.com/opencloud-eu/opencloud/pull/1306), GitHub, 2026-12-04
- [Search-service: add opensearch as distributed search backend](https://github.com/opencloud-eu/opencloud/pull/1290), GitHub, 2026-12-04
- [Release 3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub, 2026-12-04
- [Release 3.4.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.4.0), GitHub, 2026-12-04
- [Search Service, Environment Variables](https://docs.opencloud.eu/docs/dev/server/services/search/env-vars), OpenCloud Docs, 2026-12-04
