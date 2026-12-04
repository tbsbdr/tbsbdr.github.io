---
date: 2025-11-20
title: "Mandantenfähigkeit: Viele Organisationen, eine OpenCloud"
kicker: "OpenCloud · Mandanten"
description: "Ein Hoster, der hundert Schulen, Vereine oder Kanzleien mit Dateiablage versorgt, will dafür nicht hundert Instanzen warten. Zwischen OpenCloud 3.3.0 und 3.7.0 ist das Grundgerüst für Mandanten auf einer gemeinsamen Instanz entstanden: Benutzer tragen eine Mandanten-ID, sehen nur noch ihren eigenen Mandanten und können nur innerhalb davon teilen. Die Mandantenfähigkeit ist standardmäßig aus und noch nicht dokumentiert; dazu kommen für Admins mit externem Benutzerverzeichnis eine ausblendbare Login-Freigabe und ein Soft-Delete, das Konten erst stilllegt."
themen: [OpenCloud, Tech]
image: images/posts/mandanten.svg
slug: mandanten
---

Wer für viele kleine Organisationen Dateiablage anbietet, rechnet anders als eine einzelne Firma. Ein Mandant hat oft weniger als zehn Personen, manchmal nur eine. Für jeden eine eigene OpenCloud-Instanz aufzusetzen hieße, für jeden eigene Dienste, eigene Updates, eigene Überwachung und eigenen Speicher-Overhead zu betreiben. Bei ein paar Dutzend Mandanten wird daraus ein Betriebsmodell, das sich weder für den Hoster noch für die Kunden rechnet. Eine Instanz für alle wäre günstiger, solange niemand die Leute aus der anderen Organisation sieht oder ihnen versehentlich etwas freigibt.

Bis OpenCloud 3.2 gab es dieses Konzept nicht. Jeder, der sich an einer Instanz anmelden konnte, fand in der Personensuche alle anderen und konnte mit allen teilen.

## Ein Mandant ist eine Kennung am Benutzer

Wie die Trennung aussehen soll, hat das Team im Sommer 2025 in einem Architektur-Dokument festgehalten (ADR 0001, opencloud#896). Die Leitlinien sind bewusst eng: wenig zusätzlicher Ressourcenverbrauch pro Mandant, wenig Code, und niemand darf etwas aus einem anderen Mandanten sehen. Jeder Benutzer gehört zu genau einem Mandanten, ein Umzug in einen anderen ist nicht vorgesehen. Die Benutzerverwaltung liegt außerhalb von OpenCloud, es gibt einen gemeinsamen Identity Provider und ein gemeinsames LDAP-Verzeichnis, in dem jeder Benutzer ein Attribut mit seiner Mandanten-ID trägt. Getrennte Speicher je Mandant und Gruppen innerhalb eines Mandanten gehören ausdrücklich nicht dazu.

Seit 3.3.0 liest OpenCloud diese Kennung. Welches LDAP-Attribut sie enthält, legt `OC_LDAP_USER_SCHEMA_TENANT_ID` fest, ein Standardwert ist nicht gesetzt. Hat ein Benutzer eine Mandanten-ID, liefert die Personensuche nur noch Benutzer desselben Mandanten (reva#297), und eine Freigabe an jemanden aus einem anderen Mandanten lehnt der Server ab (reva#295). Die Trennung sitzt damit auf dem Server und nicht nur in der Oberfläche.

Mit 3.6.0 kam ein globaler Schalter dazu, der eine Instanz ausdrücklich in den Mandantenbetrieb versetzt: `OC_MULTI_TENANT_ENABLED=true` (opencloud#1554), standardmäßig `false`. Ist er gesetzt, weist der Proxy jeden Benutzer ohne Mandanten-ID mit `401` ab, damit niemand durch ein fehlendes Attribut in einen Zustand ohne Mandant gerät, in dem er womöglich alle sieht. Außerdem prüft OpenCloud beim Start die Konfiguration: Der Graph-Dienst muss mit `GRAPH_IDENTITY_BACKEND=cs3` laufen, der Gruppen-Dienst mit `GROUPS_DRIVER=null`. Passt das nicht, startet der Dienst mit einer Fehlermeldung nicht.

{{< figure src="/images/posts/mandanten/start-fehler.png" width="720" alt="Terminal mit zwei Startversuchen von OpenCloud 3.7.0: Mit OC_MULTI_TENANT_ENABLED=true endet das Log mit „Multi-tenant support is enabled. Only the 'null'-driver is supported by 'groups' service.“, mit zusätzlich GROUPS_DRIVER=null mit „The identity backend must be set to 'cs3' for the 'graph' service.“; beide Male ist der Container mit Exited (1) beendet." caption="Falsche Kombination, kein Start: OpenCloud bricht mit einer Meldung ab und meldet jeweils nur die erste fehlende Vorgabe. Log gekürzt (OpenCloud 3.7.0)." >}}

Diese beiden Vorgaben zeigen die Grenzen des aktuellen Stands. Über das `cs3`-Backend kann OpenCloud Benutzer lesen, aber nicht anlegen, ändern oder löschen; die Benutzerverwaltung in den Admin-Einstellungen zeigt im Mandantenbetrieb nur an. Gruppen gibt es mit dem `null`-Treiber keine. Für Mandanten mit einer Handvoll Personen ist das vertretbar, für größere Organisationen auf derselben Instanz eher nicht.

## Wie Mandanten und Benutzer angelegt werden

Offen ist bis 3.7.0, wie ein Hoster Mandanten und Benutzer anlegt, wenn er kein eigenes LDAP-Verzeichnis mit Mandanten-Attribut mitbringt. Die Antwort steht in einem zweiten Architektur-Dokument, das mit 3.6.0 beschlossen wurde (ADR 0002, opencloud#1548). OpenCloud nutzt dafür keine automatische Anlage beim ersten Login, weil dann niemand mit einem Kollegen teilen könnte, der sich noch nie angemeldet hat. Stattdessen soll die bereits vorhandene Education-API des Graph-Dienstes, die sich an der Education-API von Microsoft Graph orientiert, zur Provisionierungsschnittstelle werden. Ein Mandant heißt dort „School“. Der Hoster verbindet sein bestehendes System für Anlage und Löschung von Konten mit dieser API und behält damit den Lebenszyklus der Benutzer in der eigenen Hand. Der Preis ist, dass er dafür eine Anbindung schreiben muss.

In 3.7.0 ist dafür ein erster Baustein umgesetzt: Die Schulnummer eines Mandanten sowie die Benutzerattribute `primaryRole` und `identities` sind in der API nicht mehr Pflicht (opencloud#1663), weil ein Hoster außerhalb des Schulumfelds damit nichts anfangen kann. Lauffähig ist der beschriebene Weg damit noch nicht. Die Education-API arbeitet bislang nur mit dem LDAP-Backend des Graph-Dienstes zusammen, während der Mandantenbetrieb das `cs3`-Backend verlangt. Ebenso fehlt die Suche nach einer externen ID, die für das Löschen aus einem Fremdsystem nötig ist.

Wer die Mandantenfähigkeit in 3.7.0 einsetzen will, braucht deshalb einen Identity Provider und ein LDAP-Verzeichnis, die er selbst pflegt und in denen jeder Benutzer seine Mandanten-ID trägt. In der Konfigurationsreferenz sind `OC_LDAP_USER_SCHEMA_TENANT_ID` mit Version „next“ aufgeführt, `OC_MULTI_TENANT_ENABLED` dagegen noch nicht, und eine Anleitung zum Mandantenbetrieb gibt es noch nicht. Damit eignet sich der Stand für Pilotprojekte mit technisch versierten Betreibern.

## Wenn die Benutzer aus einem anderen System kommen

Zwei Änderungen aus dem gleichen Zeitraum helfen allen Admins, deren Benutzer in einem externen Verzeichnis gepflegt werden, ob mit Mandanten oder ohne.

Die erste betrifft die Einstellung „Login“ („Allowed“) in der Benutzerverwaltung. Wird das Konto in Keycloak, Active Directory oder einem anderen Identity Provider gesperrt oder freigegeben, führt derselbe Schalter in OpenCloud nur zu Verwirrung, denn er wirkt nicht dort, wo die Entscheidung tatsächlich fällt. Seit 3.4.0 kann man ihn mit `FRONTEND_EDIT_LOGIN_ALLOWED_DISABLED=true` ausblenden (opencloud#1406), standardmäßig bleibt er sichtbar. Die Weboberfläche wertet die Einstellung ab 3.5.0 aus (web#1121); dann fehlt der Schalter sowohl in der Detailansicht als auch beim Bearbeiten eines Benutzers.

{{< figure src="/images/posts/mandanten/login-sichtbar.png" width="640" alt="Detailansicht des Testnutzers Dennis Ritchie in der Benutzerverwaltung mit den Zeilen User name, First and last name, Email, Role, Login „Allowed“, Quota und Groups." caption="Standard: Die Detailansicht zeigt „Login: Allowed“ (OpenCloud 3.7.0)." >}}

{{< figure src="/images/posts/mandanten/login-ausgeblendet.png" width="640" alt="Dieselbe Detailansicht mit FRONTEND_EDIT_LOGIN_ALLOWED_DISABLED=true: Die Zeile Login fehlt, auf Role folgt direkt Quota." caption="Mit FRONTEND_EDIT_LOGIN_ALLOWED_DISABLED=true fehlt die Zeile „Login“ (OpenCloud 3.7.0)." >}}

Die zweite betrifft das Löschen. Bisher entfernte das Löschen eines Benutzers das Konto und seinen persönlichen Space sofort. Beim Offboarding ist das oft zu früh, weil noch jemand Dateien übernehmen muss oder eine Aufbewahrungsfrist gilt. Seit 3.4.0 gibt es dafür die Einstellung `GRAPH_USER_SOFT_DELETE_RETENTION_TIME` (opencloud#1344), seit 3.6.0 speichert OpenCloud den Zustand jedes Kontos in einem eigenen Schlüssel-Wert-Speicher in NATS (opencloud#1443). Standardmäßig steht die Zeit auf `0`, und Löschen bleibt endgültig. Setzt man einen positiven Wert, etwa `720h`, wird aus dem ersten Löschen ein Stilllegen: Das Konto wird für die Anmeldung gesperrt, der persönliche Space landet im Papierkorb statt endgültig entfernt zu werden, und OpenCloud vermerkt Zustand, Zeitpunkt, Frist und Grund. Endgültig gelöscht wird erst mit einem zweiten Aufruf von `DELETE /graph/v1.0/users/{id}` mit dem Header `Prefer: purge`. Ist das Konto noch aktiv, lehnt der Server diesen Aufruf ab.

{{< klickstrecke "Soft-Delete mit 720h ausprobiert" >}}

{{< schritt src="/images/posts/mandanten/loeschen-dialog.png" alt="Dialog „Delete user Dennis Ritchie?“ mit der Frage „Are you sure you want to delete this user?“ und den Schaltflächen „Cancel“ und „Delete“." >}}In der Benutzerverwaltung sieht das Löschen aus wie immer, der Dialog erwähnt keine Frist.{{< /schritt >}}

{{< schritt src="/images/posts/mandanten/geloescht-liste.png" alt="Benutzerliste mit fünf Benutzern ohne dennis, unten rechts die Meldung „User Dennis Ritchie was deleted successfully“." >}}Danach verschwindet das Konto aus der Liste, die Meldung spricht von „deleted“.{{< /schritt >}}

{{< schritt src="/images/posts/mandanten/anmeldung-gesperrt.png" alt="Anmeldeseite mit Benutzername dennis und der Meldung „Logon failed. Please verify your credentials and try again.“" >}}Die Anmeldung als dennis scheitert mit der üblichen Meldung „Logon failed“.{{< /schritt >}}

{{< schritt src="/images/posts/mandanten/soft-delete-api.png" alt="Terminal: Das Konto hat accountEnabled false, der persönliche Space von Dennis Ritchie hat den Zustand trashed; ein DELETE mit Prefer: purge auf das aktive Konto lynn liefert HTTP 400 „user should be hard deleted, but is still enabled, please soft delete first“, auf dennis HTTP 204." >}}Über die API ist das Konto gesperrt und der persönliche Space im Papierkorb. „Prefer: purge“ löscht erst das stillgelegte Konto, ein aktives lehnt der Server ab. Ausgaben gekürzt (OpenCloud 3.7.0, GRAPH_USER_SOFT_DELETE_RETENTION_TIME=720h).{{< /schritt >}}

{{< /klickstrecke >}}

Die Frist wird gespeichert, aber in 3.7.0 läuft noch kein Job, der Konten nach ihrem Ablauf von selbst löscht, auch wenn die Beschreibung der Einstellung das nahelegt. Die Weboberfläche sendet beim Löschen kein `purge`, sodass sich ein stillgelegtes Konto nur über die API endgültig entfernen lässt. Einen eigenen Schritt, der ein stillgelegtes Konto samt persönlichem Space zurückholt, gibt es noch nicht. Ist das Verzeichnis für OpenCloud schreibgeschützt, gelingt das Sperren nur, wenn Benutzer über eine Gruppe deaktiviert werden (`GRAPH_DISABLE_USER_MECHANISM=group`). Im Mandantenbetrieb mit dem `cs3`-Backend steht Soft-Delete nicht zur Verfügung, weil OpenCloud dort keine Benutzer löscht.

## Was daraus folgt

Für Hoster ist mit 3.7.0 die wichtigste Eigenschaft vorhanden: Menschen aus verschiedenen Organisationen können auf derselben Instanz arbeiten, ohne einander zu sehen oder einander Dateien freizugeben, und der Server erzwingt das. Was noch fehlt, ist der Weg, auf dem Mandanten und Benutzer ohne eigenes LDAP-Verzeichnis entstehen, sowie eine Doku, mit der man das ohne Blick in den Code einrichten kann. Soft-Delete und die ausgeblendete Login-Freigabe sind dagegen schon heute für jede Installation mit externem Identity Provider nutzbar, beide sind standardmäßig aus und mit je einer Einstellung einzuschalten.

## Quellen

- [Release Notes OpenCloud 3.3.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.3.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 3.4.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.4.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub, 2026-12-04
- [ADR 0001: Simple Multi-Tenancy using a single OpenCloud Instance](https://github.com/opencloud-eu/opencloud/blob/v3.7.0/docs/adr/0001-simple-multi-tenancy-using-a-single-opencloud-instance.md), GitHub, 2026-12-04
- [ADR 0002: Use the graph education API for multi-tenant user provisioning](https://github.com/opencloud-eu/opencloud/blob/v3.7.0/docs/adr/0002-use-education-api-for-multitenant-user-provisioning.md), GitHub, 2026-12-04
- [Add ADR for simple multi-tenancy (opencloud#896)](https://github.com/opencloud-eu/opencloud/pull/896), GitHub, 2026-12-04
- [Tenant (opencloud#1274)](https://github.com/opencloud-eu/opencloud/pull/1274), GitHub, 2026-12-04
- [add tenant check for shares (reva#295)](https://github.com/opencloud-eu/reva/pull/295), GitHub, 2026-12-04
- [Filter users by tenant id (reva#297)](https://github.com/opencloud-eu/reva/pull/297), GitHub, 2026-12-04
- [Introduce a multi-tenancy enablement configuration switch (opencloud#1554)](https://github.com/opencloud-eu/opencloud/pull/1554), GitHub, 2026-12-04
- [adr: use eduation api for multi-tenancy provisioning (opencloud#1548)](https://github.com/opencloud-eu/opencloud/pull/1548), GitHub, 2026-12-04
- [multi-tenancy: Optional attributes on provision API (opencloud#1663)](https://github.com/opencloud-eu/opencloud/pull/1663), GitHub, 2026-12-04
- [feat: added capability for Edit Login Allowed (opencloud#1406)](https://github.com/opencloud-eu/opencloud/pull/1406), GitHub, 2026-12-04
- [feat: hide Login allowed for users (web#1121)](https://github.com/opencloud-eu/web/pull/1121), GitHub, 2026-12-04
- [initial skel for user soft delete (opencloud#1344)](https://github.com/opencloud-eu/opencloud/pull/1344), GitHub, 2026-12-04
- [Store user state in nats-kv (opencloud#1443)](https://github.com/opencloud-eu/opencloud/pull/1443), GitHub, 2026-12-04
- [Make it possible to modify and track the state of a user (Issue #1286)](https://github.com/opencloud-eu/opencloud/issues/1286), GitHub, 2026-12-04
- [Graph-Dienst, Umgebungsvariablen (Stand 2025-11-20)](https://github.com/opencloud-eu/docs/blob/97d74735ab2f11f4c17a931d194597bee39d57d7/static/env-vars/graph_configvars.md), GitHub, 2026-12-04
