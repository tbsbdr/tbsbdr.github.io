---
date: 2026-11-22
title: "Gäste ohne Konto: Zugang per E-Mail-Link"
kicker: "OpenCloud · Gastzugang"
description: "Bisher blieb bei der Zusammenarbeit mit Externen die Wahl zwischen einem anonymen öffentlichen Link und einem vollen Konto. OpenCloud 9.0.0 bringt den Gastzugang: Man gibt im Teilen-Dialog eine E-Mail-Adresse ein, der Gast bekommt einen persönlichen Link, der 30 Minuten gilt und nur einmal funktioniert, und arbeitet danach 24 Stunden im Browser, ohne Passwort. Jeder Zugriff ist einer E-Mail-Adresse zugeordnet und lässt sich jederzeit widerrufen. Die Funktion ist standardmäßig ausgeschaltet und wird mit `OC_ENABLE_GUEST_LINKS=true` aktiviert."
themen: [OpenCloud, UX, Souveränität]
image: images/posts/gastzugang.svg
slug: gastzugang
aliases: [/2026/10/gastzugang/]
---

Ein Architekturbüro schickt Pläne an den Statiker, eine Kanzlei tauscht Entwürfe mit der Gegenseite aus, eine Behörde sammelt Unterlagen von einem Gutachter ein. In all diesen Fällen sitzt die andere Seite nicht im eigenen Verzeichnis, und trotzdem soll sie über Wochen an denselben Dateien arbeiten. Bisher gab es dafür zwei Wege, die beide nicht recht passten.

Der öffentliche Link ist schnell erstellt, aber er ist anonym. Wer ihn hat, kommt hinein, egal ob es der Statiker ist, seine Kollegin, an die er die Mail weitergeleitet hat, oder jemand, der den Link in einem Chatverlauf gefunden hat. Ein Passwort auf dem Link ändert daran wenig, denn es gilt für alle, die den Link kennen, und lässt sich ebenso weitergeben. Fragt später jemand, wer die Pläne geöffnet hat, gibt es keine Antwort.

Das volle Konto beantwortet diese Frage, verlangt aber viel. Die IT muss es anlegen, der Externe braucht ein weiteres Passwort, das er vergisst und zurücksetzen lassen muss, im Verzeichnis landen Profildaten einer Person, die nicht zur Organisation gehört, und nach dem Projekt muss jemand daran denken, das Konto wieder zu löschen. Für eine Zusammenarbeit über einige Wochen ist das zu viel, weshalb in der Praxis doch der öffentliche Link gewählt wird.

## Gäste per E-Mail einladen

Mit OpenCloud 9.0.0 gibt es einen dritten Weg. Im Teilen-Dialog gibt man die E-Mail-Adresse der externen Person ein, wählt den Eintrag mit dem Zusatz „(Guest)“ und eine Rolle, von „Can view“ bis „Can edit“, und teilt. Der Gast erhält eine E-Mail mit einem persönlichen Link, öffnet ihn im Browser und sieht die freigegebene Datei oder den Ordner. Ein Konto legt dabei niemand an, ein Passwort gibt es nicht.

{{< klickstrecke "Einen Gast einladen, in fünf Schritten" >}}
{{< schritt src="/images/posts/gastzugang/einladen-0-kontextmenue.png" alt="Kontextmenü des Ordners „Statik Neubau Lindenstraße“ mit den Einträgen „Open“, „Share“, „Copy permanent link“, „Download“ und weiteren; „Share“ ist hervorgehoben." >}}Rechtsklick auf den Ordner, dann „Share“.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/einladen-1-vorschlag.png" alt="Teilen-Dialog: Eingabe statik@example.org, darunter der Vorschlag „statik@example.org (Guest)“." >}}Adresse eingeben und den Eintrag mit „(Guest)“ wählen.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/einladen-2-rolle.png" alt="Geöffnetes Rollenmenü mit „Can view“, „Can upload“ und „Can edit“." >}}Rolle wählen, hier „Can edit“.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/einladen-4-liste.png" alt="Teilen-Panel des Ordners: unter „Shared with“ steht statik@example.org mit der Rolle „Can edit“, ein Tooltip am Kalendersymbol zeigt das Ablaufdatum." >}}Der Gast steht unter „Shared with“, mit Rolle und, falls gesetzt, Ablaufdatum.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/einladen-3-mail.png" alt="Einladungsmail „Alan Turing shared ‚Statik Neubau Lindenstraße‘ with you“ mit dem Button „Open link“ und dem Hinweis, dass der Link 30 Minuten gilt." >}}Der Gast bekommt eine Mail mit persönlichem Link.{{< /schritt >}}
{{< /klickstrecke >}}

{{< video src="/images/posts/gastzugang/gast-oeffnet-link.mp4" poster="/images/posts/gastzugang/gast-oeffnet-link-poster.png" >}}Der Gast klickt in der Mail auf „Open link“ und landet ohne Anmeldeformular im freigegebenen Ordner (OpenCloud 9.0.0, Demodaten).{{< /video >}}

Sicher ist der Zugang trotzdem, weil der Besitz des Postfachs als Nachweis dient. Wer den Link öffnen kann, hat die Mail an diese Adresse empfangen. Gespeichert wird von der Person nur die E-Mail-Adresse, die in OpenCloud zugleich ihre Kennung ist. Im Teilen-Dialog steht sie in der Liste derer, die Zugriff haben, mit Rolle und, falls gesetzt, Ablaufdatum. Im Aktivitätsprotokoll erscheint der Gast mit seiner Adresse, sodass sich nachvollziehen lässt, wer eine Datei bearbeitet hat. Gehört eine eingegebene Adresse bereits zu einem internen Konto, schlägt OpenCloud dieses Konto vor statt eines Gastes.

{{< figure src="/images/posts/gastzugang/aktivitaeten-gast.png" width="536" alt="Panel „Activities“ des Ordners: oben „statik@example.org added Plan_EG_v4.pdf to Statik Neubau Lindenstraße“, darunter die Einträge von Alan Turing zum Teilen und zum Ablaufdatum." caption="Im Aktivitätsprotokoll steht der Gast mit seiner Adresse, hier nach dem Hochladen einer neuen Planversion (OpenCloud 9.0.0, Demodaten)." >}}

Die Versionshinweise zu 9.0.0 stellen die drei Wege nebeneinander. Der öffentliche Link eignet sich für einmaliges Verschicken oder Einsammeln von Dateien und identifiziert niemanden. Das Konto ist für die tägliche Arbeit des eigenen Teams gedacht. Der Gastzugang ist für die laufende Zusammenarbeit mit einem namentlich bekannten externen Partner gebaut und braucht dafür nur eine E-Mail-Adresse.

| | Öffentlicher Link | Gastzugang | Konto |
|---|---|---|---|
| Gedacht für | Einmal verschicken oder einsammeln | Laufende Arbeit mit bekannten Externen | Tägliche Arbeit im eigenen Team |
| Wer hineinkommt | Jeder, der den Link hat | Wer das Postfach besitzt | Die angemeldete Person |
| Weitergeben | Link und Passwort lassen sich weiterleiten | Link gilt nur einmal, PIN nur im eigenen Browser | Passwort ist persönlich |
| Passwort | Optional, für alle gleich | Keins | Persönlich |
| Im Aktivitätsprotokoll | Niemand zuzuordnen | Mit E-Mail-Adresse | Mit Namen |
| Daten zur Person | Keine | Nur die E-Mail-Adresse, gelöscht mit der Freigabe | Profil im Verzeichnis |
| Freigeben lassen sich | Dateien, Ordner, Spaces | Dateien und Ordner | Dateien, Ordner, Spaces |
| Clients | Browser | Nur Browser | Browser, Desktop, Mobil |
| Gültigkeit | Bis Ablaufdatum oder Löschen | Sitzung 24 Stunden, verlängerbar, solange die Freigabe besteht | Dauerhaft |
| Aufwand für die IT | Keiner | Einmal einschalten, Mailversand nötig | Konto anlegen und später löschen |
| Beenden | Link löschen | Freigabe entfernen, wirkt sofort | Konto sperren oder löschen |

## Vorbild: Magic Links

Den Anstoß für den Entwurf gab ein Artikel von Schlomo Schapiro, „Static Website Authentication with Magic Link Made Easy“ vom Mai 2025. Darin beschreibt er, wie er das Programm einer Konferenz nur für die angemeldeten Teilnehmer zugänglich machte. Von ihnen kannte er nur die E-Mail-Adresse aus der Anmeldung, und genau diese machte er zum Schlüssel: Wer Zugang will, bekommt einen Link per Mail, der etwa 15 Minuten gilt. Ein Klick darauf setzt ein signiertes Cookie, das JavaScript nicht lesen kann, und damit bleibt die Sitzung bestehen. Passwörter gibt es nicht, eine Datenbank auch nicht, und außer der E-Mail-Adresse wird nichts erhoben. Schapiro schreibt, der Abschied vom Passwort sei viel einfacher gewesen, als er selbst befürchtet hatte.

Übernommen hat OpenCloud den Kern: die E-Mail-Adresse als einzige Angabe zur Person, ein kurzlebiger Link im Postfach als Nachweis, danach eine Sitzung in einem signierten, für Skripte unlesbaren Cookie. An drei Stellen verlangt die Zusammenarbeit an Dateien mehr als ein Konferenzprogramm, und dort geht die Umsetzung weiter.

Erstens soll der Server wissen, wer der Gast ist. Schapiros Sitzung enthält bewusst nur die Aussage „angemeldet“, weil für ein Programmheft nicht zählt, wer es liest. Beim Gastzugang dagegen trägt die Sitzung die Freigabe, zu der sie gehört, und hinter der Freigabe steht die E-Mail-Adresse. Genau das macht den Unterschied zum öffentlichen Link aus.

Zweitens ist jeder Link nur einmal gültig. Schapiro nimmt in Kauf, dass ein weitergeleiteter Link auch beim Empfänger funktioniert, und begründet das mit den moderaten Anforderungen an ein Konferenzprogramm. Bei Verträgen oder Bauplänen genügt das nicht. In OpenCloud verliert ein Link mit dem ersten Klick seine Gültigkeit und läuft nach 30 Minuten ab, wenn ihn niemand benutzt hat. Wer einen benutzten Link an jemand anderen weitergibt, gibt damit keinen Zugang weiter.

Drittens muss die Sitzung enden und sich verlängern lassen, ohne dass der Gast jeden Tag von vorn beginnt. Dafür gibt es eine PIN, die der nächste Abschnitt beschreibt.

Die Daten bleiben dabei so knapp wie bei Schapiro. Der Dienst `auth-guest` speichert pro Freigabe einen Datensatz, der von Link, PIN und Browser-Nonce nur Hashwerte enthält, die PIN als argon2id-Hash. Wird die Freigabe entfernt oder läuft sie ab, löscht der Dienst den Datensatz.

## 30 Minuten, 24 Stunden, PIN

{{< diagramm src="/images/posts/gastzugang/ablauf.svg" schmal="/images/posts/gastzugang/ablauf-schmal.svg" alt="Ablaufdiagramm: Die teilende Person lädt einen Gast mit E-Mail-Adresse, „(Guest)“ und Rolle ein. OpenCloud schickt eine Mail mit persönlichem Link, ohne Konto und Passwort. Der Gast öffnet den Link, der 30 Minuten und nur einmal gilt, und arbeitet dann 24 Stunden in einer Sitzung mit signiertem Cookie. Endet die Sitzung bald, kommt 15 Minuten vorher ein Hinweis, eine sechsstellige PIN per Mail verlängert sie, gültig nur in diesem Browser. Ist sie abgelaufen, führt der alte Link zu „Check your inbox“ und ein neuer Link kommt per Mail. Jederzeit kann die Freigabe entfernt werden, dann endet der Zugriff sofort." >}}Der Weg eines Gastes: Einladung, Sitzung, Verlängerung oder neuer Link.{{< /diagramm >}}


Im Alltag des Gastes laufen drei Zeiten. Der Link aus der Einladung gilt 30 Minuten und nur einmal; diese Dauer ist im Code fest eingestellt und nicht konfigurierbar. Öffnet der Gast ihn, beginnt eine Sitzung von 24 Stunden, die Admins über `AUTH_GUEST_JWT_TTL` anpassen können. Solange sie läuft, kommt der Gast im selben Browser auch über den bereits benutzten Link wieder hinein.

Eine Viertelstunde vor dem Ende der Sitzung blendet die Weboberfläche einen Hinweis ein. Fordert der Gast eine PIN an, erhält er eine sechsstellige Zahl per Mail, gibt sie ein und arbeitet ohne Unterbrechung weiter. Die PIN gilt standardmäßig 30 Minuten (`AUTH_GUEST_PIN_AND_NONCE_TTL`) und ist an den Browser gebunden, in dem sie angefordert wurde: Ein Cookie mit einer Nonce, das nur über HTTPS übertragen wird, muss bei der Eingabe mitkommen. Wer die PIN aus einer abgefangenen Mail in einem anderen Browser eingibt, scheitert daran.

{{< klickstrecke "Sitzung mit PIN verlängern" >}}
{{< schritt src="/images/posts/gastzugang/pin-1-hinweis.png" alt="Hinweis „Your session expires soon“ mit dem Button „Request PIN“." >}}Vor Ablauf erscheint der Hinweis mit „Request PIN“.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/pin-2-mail.png" alt="Mail „Your new link to ‚Statik Neubau Lindenstraße‘“ mit einer sechsstelligen Test-PIN und dem Hinweis, dass Link und PIN 30 Minuten gelten." >}}Die PIN kommt per Mail, zusammen mit einem neuen Link.{{< /schritt >}}
{{< schritt src="/images/posts/gastzugang/pin-3-eingabe.png" alt="Dialog „Enter PIN“ mit eingetragener PIN und dem Button „Continue“." >}}PIN eingeben, „Continue“, weiterarbeiten.{{< /schritt >}}
{{< /klickstrecke >}}

Ist die Sitzung schon abgelaufen, öffnet OpenCloud eine Seite zur Erneuerung und schickt einen neuen Link an die hinterlegte Adresse. Der Gast muss also nicht den Kollegen anschreiben, der ihn eingeladen hat, solange die Freigabe besteht.

{{< figure src="/images/posts/gastzugang/link-erneuern.png" width="645" alt="Seite „Check your inbox“: „This invitation link can no longer be used. We sent you an email with a new one, open it to continue.“" caption="Ohne gültige Sitzung führt der alte Link auf diese Seite, der neue Link ist dann schon unterwegs (OpenCloud 9.0.0)." >}}

Weil diese Endpunkte ohne Anmeldung erreichbar sind, sind sie begrenzt. Nach fünf falschen PINs (`AUTH_GUEST_BACKOFF_MAX_ATTEMPTS`) wird die PIN ungültig, und zwischen den Versuchen wächst die Wartezeit exponentiell von einer bis zu 30 Sekunden. Erneuerungen ohne gültige Sitzung sind auf eine pro Minute und 50 pro Tag und Freigabe begrenzt (`AUTH_GUEST_QUOTA_COOLDOWN`, `AUTH_GUEST_QUOTA_DAILY_CAP`). Den Tageswert haben die Entwickler bewusst über 48 gelegt, die Zahl der 30-Minuten-Fenster eines Tages, damit niemand, der nur die Kennung der Freigabe kennt, den Gast durch gezieltes Ausschöpfen aussperren kann. Solange der neueste Link noch unbenutzt und gültig ist, bewirkt eine solche Anfrage nichts. Erneuerungen mit Sitzung, die eine neue PIN erzeugen, sind auf eine pro fünf Minuten und fünf pro Tag begrenzt (`AUTH_GUEST_SESSION_QUOTA_COOLDOWN`, `AUTH_GUEST_SESSION_QUOTA_DAILY_CAP`). Das begrenzt auch, wie viele PINs jemand mit einer gestohlenen Sitzung durchprobieren kann. Den Link aus der Mail betrifft keine dieser Sperren.

## Widerruf, Ablauf und Rechte

Wer teilt, kann die Rolle des Gastes jederzeit ändern, ein Ablaufdatum setzen oder die Freigabe entfernen. Das Entfernen wirkt sofort, auch wenn der Gast gerade eine gültige Sitzung hat, denn OpenCloud prüft bei jeder Anfrage des Gastes, ob die zugehörige Freigabe noch existiert. Nach dem Ablaufdatum werden keine neuen Links mehr ausgestellt. Bereits heruntergeladene Kopien bleiben beim Gast, darauf weist auch die Benutzerdokumentation hin.

Gäste einladen dürfen in der Standardkonfiguration die Rollen Admin, Space Admin und User. Die Berechtigung heißt „Invite guests by email“ (`Shares.GuestMailWrite`) und lässt sich Rollen entziehen, wenn nur bestimmte Personen nach außen teilen sollen.

Für Datenschutzverantwortliche zählt, dass der Gastzugang mit einem einzigen personenbezogenen Datum auskommt. Nach Projektende muss niemand ein Profil oder einen Verzeichniseintrag aufräumen. Was OpenCloud über den Gast speichert, hängt an der Freigabe und verschwindet mit ihr.

## Einschalten und Grenzen

Der Gastzugang ist in 9.0.0 standardmäßig ausgeschaltet. Eingeschaltet wird er mit `OC_ENABLE_GUEST_LINKS=true`. Voraussetzung ist ein funktionierender Mailversand, also eine SMTP-Konfiguration und ein laufender `notifications`-Dienst, denn ohne Mail erreicht den Gast weder Link noch PIN. Wer von 8.x aktualisiert, muss vorher die Konfiguration migrieren, damit `opencloud.yaml` die Einstellungen `auth_guest.service_account` enthält; sonst startet der Dienst `auth-guest` nicht und der Container startet immer wieder neu. Die Sitzungen sind mit einem Schlüssel signiert, der per HKDF aus `OC_JWT_SECRET` abgeleitet wird. Wer dieses Geheimnis wechselt, beendet damit alle Gastsitzungen.

Einige Grenzen sollte man kennen. Gäste arbeiten nur im Browser, Desktop- und Mobil-Clients bleiben ihnen verschlossen. Teilen lassen sich Dateien und Ordner, Spaces nicht. Ein Ablaufdatum ist möglich, aber nicht vorgeschrieben; ein voreingestelltes Höchstalter für Gastfreigaben ist noch offen. Das Abmelden, seit 9.1.0 vorhanden, löscht das Cookie im Browser, die signierte Sitzung selbst bleibt aber bis zu ihrem Ablauf gültig, weil der Server sie nicht speichert. Wer den Zugang sofort beenden will, entfernt die Freigabe.

Und 9.0.0 ist ein Rolling Release. Die Dokumentation rät davon ab, solche Versionen produktiv zu betreiben. 9.1.0 und 9.2.0 haben bereits eine Reihe von Fehlern behoben, etwa beim Zusammenspiel der Gastsitzung mit Tresoren und Versionen oder bei der Schreibweise von E-Mail-Adressen. Wer den Gastzugang ausprobieren will, nimmt am besten die neueste Version.

## Quellen

- [Release v9.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v9.0.0), GitHub, 2026-10-27
- [Release v9.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v9.1.0), GitHub, 2026-11-11
- [Epic: Share with externals via Mail-temp Pin](https://github.com/opencloud-eu/opencloud/issues/2513), GitHub, 2026-03-23
- [Discuss/Define authentication mechanism for "magiclinks"](https://github.com/opencloud-eu/opencloud/issues/2517), GitHub, 2026-03-24
- [feat(guestlinks)!: auth-guest service](https://github.com/opencloud-eu/opencloud/pull/3609), GitHub, 2026-10-06
- [Guest invite](https://github.com/opencloud-eu/web/pull/2915), GitHub, 2026-09-29
- [feat: Guest auth](https://github.com/opencloud-eu/web/pull/3338), GitHub, 2026-10-14
- [Add "guestlinks" authmanager](https://github.com/opencloud-eu/reva/pull/822), GitHub, 2026-10-01
- [auth-guest README](https://github.com/opencloud-eu/opencloud/blob/main/services/auth-guest/README.md), GitHub, 2026-12-04
- [Set Up the Guest Feature](https://docs.opencloud.eu/docs/admin/configuration/sharing-and-federation/guest-feature), OpenCloud Docs, 2026-12-04
- [Guest Access](https://docs.opencloud.eu/docs/user/sharing/guest-access), OpenCloud Docs, 2026-12-04
- [Upgrading to OpenCloud 9.x.x](https://docs.opencloud.eu/docs/next/admin/maintenance/upgrade/rolling/upgrade-9.x.x), OpenCloud Docs, 2026-12-04
- [SCOPE.md](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub, 2026-12-04
- [Static Website Authentication with Magic Link Made Easy](https://schlomo.schapiro.org/2025/05/static-website-authentication-with.html), Schlomo Schapiro, 2025-05-12
