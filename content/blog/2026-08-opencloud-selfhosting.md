---
date: 2026-08-15
title: "Eigene Dateicloud für 50 Euro: OpenCloud auf dem Homeserver"
kicker: "Vortrag · FrOSCon 2026"
description: "Ein gebrauchter Thin Client für 50 Euro, Docker und ein Git-Repository reichen für eine eigene Dateicloud mit Web-Office, Volltextsuche, Kalender und Zwei-Faktor-Login. Auf der FrOSCon 2026 haben Jannik Stehle und ich das Schritt für Schritt gezeigt: Daten an einen festen Ort legen, sichern, aktualisieren und mit Let's Encrypt ins Internet bringen. Weil OpenCloud keine Datenbank für Metadaten braucht, ist das Backup ein Kopierbefehl."
teaser: "Thin Client für 50 Euro, Docker, Git: eine eigene Dateicloud aufsetzen, mit cp -a sichern, mit drei Befehlen updaten und per Let's Encrypt online bringen."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-selfhosting/opencloud-selfhosting-titel.jpg
slug: opencloud-selfhosting
---

> **Vortrag:** „Weg von Dropbox & Co.: Einstieg in OpenCloud Selfhosting“, FrOSCon 2026, Hochschule Bonn-Rhein-Sieg, Sankt Augustin, 15. August 2026, 60 Minuten, Deutsch, mit Jannik Stehle. [Video bei media.ccc.de](https://media.ccc.de/v/froscon2026-3605-weg_von_dropbox_co_einstieg_in_opencloud_selfhosting) · [Video auf YouTube](https://www.youtube.com/watch?v=FA5cD0JGXTs)
{.vortrag}

Diese Anleitung ist für Einsteiger: Wer schon einmal etwas auf der Shell gemacht, SSH benutzt und Docker gestartet hat, kommt mit. Kubernetes und Hochverfügbarkeit bleiben außen vor.

{{< figure src="/images/posts/opencloud-selfhosting/video-1-buehne.jpg" width="800" alt="Hörsaal mit Tafel und FrOSCon-Banner: Ein Referent mit Headset steht am Pult und erklärt, der zweite sitzt daneben." caption="Jannik Stehle und Tobias Baader auf der FrOSCon 2026 (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Freie Schreibwerkzeuge

Wer ist laut Forbes die reichste fiktive Figur? Smaug, der Drache aus dem „Hobbit“, mit 62 Milliarden Dollar. Die reichste reale Person stand im August 2026 bei rund 800 Milliarden Dollar, ein Jahr zuvor waren es noch 300. Die Wirklichkeit hat die Fiktion überholt.

Jede Form von Zentralisierung bedroht das freie Internet mit offenen Standards, Dezentralität und Netzneutralität. Nietzsche schrieb: „Unser Schreibzeug arbeitet mit an unseren Gedanken.“ Heute ist das Internet das Schreibzeug, mit dem eine Gesellschaft denkt. Die großen Plattformen bestimmen, was anschlussfähig ist: Kurzes, Schnelles, Emotionales, Teilbares wird belohnt, Langsames und Komplexes benachteiligt. Ohne freie Schreibwerkzeuge gibt es keine freie Gesellschaft. OpenCloud ist eins davon.

Privat erkläre ich OpenCloud so: wie OneDrive, nur ohne Schnüffeleien. Etwas genauer ist es eine Dateicloud in Go, ohne extra Datenbank für die Metadaten, mit einer schnellen, barrierefreien Weboberfläche und 100 Prozent Open Source unter Apache 2.0 und AGPL. Unser Ziel ist, Admins das Leben so einfach wie möglich zu machen. Selbst hosten hat nur eine Zukunft, wenn es annähernd so einfach wird wie SaaS.

## Thin Client mit 6 Watt

Mein Homeserver ist ein gebrauchter Dell Wyse 5070 mit 8 GB RAM und einer neun Jahre alten Vierkern-CPU, gekauft für 50 Euro ohne SSD. Er ist für OpenCloud völlig übermotorisiert, ein Raspberry Pi geht auch. Darauf läuft Ubuntu Server LTS. Im Leerlauf braucht das System etwa 6 Watt, bei 33 Cent pro Kilowattstunde rund 17 Euro im Jahr.

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-1-homeserver.svg" alt="Folie Was brauchen wir? Voraussetzungen. Homeserver z. B.: Dell Wyse 5070, 8 GB RAM, 2 TB SSD 9 Jahre alter 4-Kern- Celeron 1,5 GHz gebraucht 50 € (ohne SSD). Linux z. B.: Ubuntu Server LTS Nachinstallieren: docker, git. Stromkosten-Beispiel: 6 Watt im Idle ca. 17 € / Jahr (0,33 € pro kWh)." >}}Folie aus dem Vortrag: Was der Homeserver braucht{{< /diagramm >}}

Zum Core von OpenCloud gehören Dateien, Freigaben, Spaces und WebDAV. Größere Dienste laufen als eigene Container daneben. Für das Beispiel haben wir Traefik als Reverse Proxy mit Let's Encrypt gewählt, Collabora als Web-Office, Apache Tika für die Volltextsuche, Keycloak mit OpenLDAP für Benutzerverwaltung und MFA sowie Radicale für Kalender und Kontakte.

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-2-dienste.svg" alt="Folie Was soll unsere Cloud können? OpenCloud besteht aus dem Core und den darin integrierten Diensten. Die großen Dienste gehören nicht zum Core, sie laufen als eigene Container. Tabelle mit Funktion, Dienst und Auswahl für unser Beispiel: Dateien, Sharing, Spaces, WebDAV: OpenCloud (Core) (ausgewählt); Reverse Proxy, TLS per Let's Encrypt: Traefik (ausgewählt); Web-Office: Collabora (ausgewählt); Web-Office, Alternative: Euro Office; Volltextsuche in Dateien, OCR: Apache Tika (ausgewählt); Suchindex für große Instanzen: OpenSearch; Nutzerverzeichnis: OpenLDAP (ausgewählt); Zugriffsverwaltung, MFA, SSO: Keycloak (ausgewählt); Anmeldung über fremdes IdP: Entra ID, Authelia; Kalender und Kontakte: Radicale (ausgewählt); Virenscan: ClamAV; Objektspeicher statt Dateisystem: S3, etwa MinIO; Metriken: Prometheus-Endpunkt." >}}Folie aus dem Vortrag: Core und Dienste, mit unserer Auswahl{{< /diagramm >}}

## Vier Zeilen in /etc/hosts

OpenCloud braucht immer eine HTTPS-Adresse. Für den ersten Start im Heimnetz tragen wir deshalb auf dem Laptop, nicht auf dem Server, vier Namen in `/etc/hosts` ein, die auf die IP des Homeservers zeigen: `cloud.opencloud.test`, `collabora.opencloud.test`, `traefik.opencloud.test` und `keycloak.opencloud.test`.

Auf dem Server installieren wir Docker nach der offiziellen Anleitung, schalten es mit `systemctl enable docker && systemctl start docker` dauerhaft ein und holen uns das Repository `opencloud-compose`. Es enthält keinen Programmcode, nur die Beschreibung, welche Container mit welchen Einstellungen starten.

```bash
mkdir -p /srv/apps && cd /srv/apps
git clone https://github.com/opencloud-eu/opencloud-compose.git
cd opencloud-compose
cp .env.example .env
```

Die `.env` ist ab jetzt die zentrale Konfigurationsdatei. Darin steht unter „Keycloak Shared User Directory“ eine auskommentierte Zeile `COMPOSE_FILE=…`, die festlegt, welche Bausteine starten. Wir entfernen das `#`, starten mit `docker compose up -d`, akzeptieren im Browser die selbstsignierten Zertifikate, zuerst das von Keycloak, und melden uns mit `admin`/`admin` an. Damit laufen Dateicloud, Web-Office, MFA, Kalender und Volltextsuche.

{{< figure src="/images/posts/opencloud-selfhosting/video-3-demo.jpg" width="800" alt="OpenCloud-Weboberfläche im persönlichen Bereich mit vier Dateien, rechts der Dialog „Share with people“ mit Mary Kenneth Keller und den Rollen „Can view“, „Can view (secure)“ und „Can edit“." caption="Live-Demo: Teilen in der OpenCloud-Weboberfläche (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Daten raus aus dem Docker-Volume

Noch liegen die Dateien in einem internen Docker-Volume. Ein `docker compose down -v` oder `docker volume prune`, und alles ist weg. Wir wollen ein normales Verzeichnis:

```bash
mkdir /srv/apps/opencloud-data
mkdir /srv/apps/opencloud-config
chown -R 1000:1000 /srv/apps/opencloud-config /srv/apps/opencloud-data
chmod -R 0700 /srv/apps/opencloud-config /srv/apps/opencloud-data
```

In der `.env` tragen wir die Pfade bei `OC_CONFIG_DIR` und `OC_DATA_DIR` ein. Ab jetzt landet jede hochgeladene Datei in diesem Ordner auf dem Server.

{{< figure src="/images/posts/opencloud-selfhosting/video-2-datenordner.jpg" width="800" alt="Bühnenansicht mit Folie „Wie legen wir einen langlebigen Ort für Files fest?“ und den Befehlen mkdir, chown und chmod, links der Referent am Pult." caption="Ein fester Ort für die Daten (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Backup ohne Datenbank

Warum sind Backups so kompliziert? Als wir OpenCloud, damals noch als Infinite Scale, neu entwickelt haben, fragten wir uns, welche Komponente in den PHP-Clouds die meisten Probleme macht. Der klare Gewinner war die Datenbank. Beim Upload wird eine Datei aufgeteilt: Die Metadaten wie Name und Rechte kommen ins Büro, also die Datenbank, die Datei selbst ins Lager auf der Festplatte. Beide müssen synchron bleiben. Wir nennen das Split-Brain-Problem. Wenn eine Seite Probleme hat, ist die Datei nicht mehr erreichbar, und das ist Datenverlust.

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-3-metadaten.svg" alt="Folie Metadaten auf der Festplatte. Keine DB zur langfristigen Persistierung von Daten. Metadaten leben ganz einfach auf der Festplatte. Vorteile: Massiver Gewinn an Zuverlässigkeit. Keine Datenbankwartung für Admins. Skaliert mit deinem Speicher. Einzige Quelle der Wahrheit. Daneben eine Skizze eines Lagers mit Regalen voller Kisten." >}}Folie aus dem Vortrag: Metadaten auf der Festplatte{{< /diagramm >}}

OpenCloud speichert die Metadaten in den Extended Attributes (xattrs) des Dateisystems, direkt an der Datei. Wir haben die Zettel aus dem Büro an die Kisten im Lager geheftet. Ins Backup gehören damit nur `opencloud-data`, `opencloud-config` und die `.env`. Den Suchindex baut OpenCloud bei Bedarf neu auf. Der einfachste Weg:

```bash
docker compose stop
cp -a /srv/apps/opencloud-config /srv/apps/opencloud-data \
  /srv/apps/opencloud-compose/.env /mnt/backup/
docker compose start
```

Wichtig ist das `-a`, sonst fehlen die xattrs und damit die Metadaten. Besser ist `rsync -aAXH`, das nur Änderungen überträgt. Noch besser ist restic: inkrementell, dedupliziert, verschlüsselt und damit auch für ein Ziel außer Haus geeignet. Wer ZFS oder btrfs nutzt, kann vorher einen Snapshot ziehen, der in Sekunden fertig ist, und die Cloud läuft gleich weiter. Ein Snapshot liegt aber auf derselben Platte und ersetzt kein Backup. Egal mit welcher Methode: Man sichert OpenCloud auf Dateiebene.

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-4-backup.svg" alt="Folie Was muss ins Backup? /srv/apps/opencloud-data: Dateien und Metadaten, das Wichtigste. /srv/apps/opencloud-config: opencloud.yaml mit allen erzeugten Secrets. /srv/apps/opencloud-compose/.env: Unsere Konfiguration. Der Suchindex darf fehlen, den baut OpenCloud neu auf." >}}Folie aus dem Vortrag: Was ins Backup gehört{{< /diagramm >}}

## Updates mit drei Befehlen

```bash
git pull
docker compose pull
docker compose up -d
```

Welche Version kommt, steuern zwei Variablen in der `.env`. `OC_DOCKER_IMAGE` ist der Release-Kanal: `opencloudeu/opencloud-rolling` für neue Funktionen, die wir im Team auch privat nutzen, oder die stabile Fassung, die zweimal im Jahr erscheint und eher für den kommerziellen Einsatz gedacht ist. `OC_DOCKER_TAG` bestimmt die Version. Leer gelassen gilt die Version, die in der `docker-compose.yml` steht.

OpenCloud nutzt Semantic Versioning, und das wird oft missverstanden. Ändert sich die letzte Stelle, ist es ein Bugfix, die mittlere bringt neue Funktionen und bleibt kompatibel. Springt die erste Stelle, zum Beispiel von 7 auf 8, ist das ein Breaking Change, und man muss in die Release Notes schauen. Bei Marketing-Versionen wie Windows 10 und 11 ist es genau andersherum. Ich empfehle deshalb `OC_DOCKER_TAG=7`, im August 2026 die aktuelle Major-Version: alle Updates innerhalb von 7, aber nie automatisch auf 8.

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-5-semver.svg" alt="Folie OpenCloud nutzt Semantic Versioning, Beispiel 7.4.1. 7 MAJOR: Inkompatible Änderung. Nicht abwärtskompatibel. Die Konfiguration muss angefasst werden. 4 MINOR: Neue Funktionen. Abwärtskompatibel. Es kommt etwas dazu, alles Bisherige läuft weiter. 1 PATCH: Fehlerbehebungen. Abwärtskompatibler Patch für einen Fehler, keine neuen Funktionen. Major Upgrade: Release Notes prüfen, ob Maßnahmen erforderlich sind. Kontraintuitiv: Bei Marketing-Versionierung signalisiert die erste Stelle meist neue Features." >}}Folie aus dem Vortrag: Semantic Versioning{{< /diagramm >}}

{{< diagramm src="/images/posts/opencloud-selfhosting/folie-6-version.svg" alt="Folie Empfohlen: auf Major-Version pinnen, z. B. „7“. In /srv/apps/opencloud-compose/.env: OC_DOCKER_IMAGE=opencloudeu/opencloud-rolling und OC_DOCKER_TAG=7. Tabelle OC_DOCKER_TAG und was wir bekommen: 7: alle 7.x.x, nie einen Sprung auf 8; 7.4: nur noch Patches innerhalb 7.4; 7.4.0: exakt diese Version, nichts bewegt sich; leer: die Version aus der docker-compose.yml, ändert sich mit git pull; latest: springt auch über Major-Grenzen. Für den Betrieb ungeeignet." >}}Folie aus dem Vortrag: Auf die Major-Version pinnen{{< /diagramm >}}

## Passwortzwang abschalten

Einstellungen aus der `docker-compose.yml` kann man direkt in der `.env` setzen. Wer mehr braucht, legt eine eigene Datei wie `custom/opencloud-extra.yml` an und hängt sie an `COMPOSE_FILE` an. Das häufigste Beispiel: OpenCloud ist ab Werk so sicher wie möglich eingestellt, und jeder öffentliche Link braucht ein Passwort. Mit `OC_SHARING_PUBLIC_SHARE_MUST_HAVE_PASSWORD=false` sind Links ohne Passwort möglich, `OC_SHARING_PUBLIC_WRITEABLE_SHARE_MUST_HAVE_PASSWORD=true` behält den Zwang für beschreibbare Links.

## Raus aus dem Heimnetz

Bevor die Cloud ins Internet geht, ändern wir in Keycloak das Admin-Passwort (Login `kcadmin`/`admin`). Dort legt man auch Nutzer und Gruppen an und erzwingt Zwei-Faktor-Login. Dann kommen vier Subdomains ins DNS: `cloud`, `collabora`, `keycloak` und `traefik`. Weil sich die öffentliche IP zu Hause alle paar Tage ändert, nutze ich einen DynDNS-Dienst, den meine Fritz!Box aktualisiert, und lege die Namen als CNAME an. In der `.env` kommen die Namen in `OC_DOMAIN`, `COLLABORA_DOMAIN`, `KEYCLOAK_DOMAIN` und `TRAEFIK_DOMAIN`, `INSECURE=true` wird auskommentiert und `TRAEFIK_ACME_MAIL` gesetzt.

Let's Encrypt hat Rate Limits. Wer sich bei der Domain-Prüfung mehrfach vertut, muss warten. Deshalb erst mit dem Staging-Server testen:

```bash
TRAEFIK_ACME_CASERVER=https://acme-staging-v02.api.letsencrypt.org/directory
```

Steht im Zertifikat im Browser „Fake LE Intermediate X1“, funktioniert die Kette. Dann die Cloud stoppen, die Testzertifikate mit `rm -r certs` löschen, darüber stolpern viele, die Zeile wieder auskommentieren und neu starten. Danach gibt es ein grünes Schloss: eine eigene Dateicloud unter eigener Domain, leicht zu sichern, leicht zu aktualisieren, und die Daten liegen bei euch.

Dazu kommen Web Extensions, etwa Draw.io, Cast zum Streamen auf einen Chromecast und Arcade, mit der man legal erworbene Super-Nintendo-Spiele im Browser spielt. Installiert wird eine Extension, indem man das ZIP aus dem App Store nach `config/opencloud/apps` entpackt und OpenCloud neu startet.

## Häufige Fragen

Reicht eine virtuelle Maschine? Ja, ein Kern und 4 GB RAM genügen für eine einfache Konfiguration. Last erzeugen eher die Container drumherum, etwa Tika bei vielen Dateien.

Braucht OpenCloud wirklich keine Datenbank? Für die Metadaten nicht. Damit es trotzdem schnell ist, nutzen wir NATS als Cache, aber nicht als dauerhaften Speicher. Keycloak und Traefik haben eigene Datenspeicher, sie sind Dienste außen herum. Weil es kein Split-Brain gibt, können Geräte oder Programme Dateien direkt in die Ordner schreiben, und OpenCloud zeigt sie an. Rechenzentren für Forschung nutzen genau das.

Und die Daten von Keycloak? Keycloak-Datenbank und LDAP liegen standardmäßig in benannten Docker-Volumes. Sie gehören ins Backup, und ihre Pfade lassen sich ebenfalls in der `.env` setzen.

Kommen Nutzer aus Keycloak automatisch in OpenCloud? Ja, das Compose-Repository ist fertig verdrahtet. Nutzer werden beim ersten Login in OpenCloud angelegt, und über Keycloak lässt sich auch Entra ID anbinden.

Und die Handyfotos der Familie? Dafür gibt es die Apps für iOS und Android, die im Hintergrund synchronisieren. Wer nur Fotos sichern will, ist außerdem mit Immich gut bedient.

Wie kommen Leute um die 60 mit der Oberfläche zurecht? Ein Beispiel aus Tests mit Lehrkräften: Die Aufgabe war, ein Dokument im Web-Office zu öffnen, im Menü stand „Öffnen in Collabora“, und beim lauten Denken hieß es: „Collabora kenne ich nicht, klicke ich nicht drauf.“ Seitdem wissen wir, dass dort ein Wort wie Web-Office stehen muss und kein Markenname.

Werden Dateien verschlüsselt abgelegt? Standardmäßig nicht. Bei S3 nutzen wir Verschlüsselung at rest. Ende-zu-Ende-Verschlüsselung war im August 2026 für eines der nächsten Releases angekündigt, mit den üblichen Grenzen: keine Suche, schwierige Zusammenarbeit. Laut einem Hinweis aus dem Publikum ist sie mit rclone crypt kompatibel.

Läuft Podman? Das Compose-Repository unterstützt es noch nicht.

Und wenn DynDNS nicht klappt? WLAN am Handy aus und über mobile Daten testen.

## Quellen

- [Weg von Dropbox & Co.: Einstieg in OpenCloud Selfhosting](https://media.ccc.de/v/froscon2026-3605-weg_von_dropbox_co_einstieg_in_opencloud_selfhosting), media.ccc.de
- [Aufzeichnung des Vortrags](https://www.youtube.com/watch?v=FA5cD0JGXTs), OpenCloud, YouTube
- [Fahrplan FrOSCon 2026](https://programm.froscon.org/2026/events/3605.html), FrOSCon
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
- [Dokumentation](https://docs.opencloud.eu), OpenCloud
- [Docker Engine installieren](https://docs.docker.com/engine/install/), Docker
- [Staging Environment](https://letsencrypt.org/docs/staging-environment/), Let's Encrypt
- [Semantic Versioning 2.0.0](https://semver.org/lang/de/), semver.org
