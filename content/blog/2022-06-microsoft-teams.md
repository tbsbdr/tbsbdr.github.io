---
date: 2022-06-01
title: "Microsoft Teams ohne OneDrive: ownCloud als Dateiablage"
kicker: "Vortrag · ownCloud Tech Talk 2022"
description: "Wer in Microsoft Teams eine Datei in den Chat zieht, lädt sie auf Microsoft-Server. Die Teams-Integration von ownCloud bettet die Dateiablage als eigenen Bereich in Teams ein, per Single Sign-on mit Azure AD. Durch den Chat wandern nur Links, die Dateien bleiben auf dem eigenen Server, und wer zugreifen darf, entscheidet allein ownCloud. Mein Tech Talk von 2022 zum Nachlesen."
teaser: "Teams im Alltag, Dateien auf dem eigenen Server: Durch den Chat gehen nur Links, die Rechte vergibt ownCloud. Demo, Grenzen und Fragen aus dem Tech Talk."
themen: [Vortrag, Souveränität, Tech]
image: images/posts/microsoft-teams.svg
slug: microsoft-teams
---

> **Vortrag:** „Integrate Microsoft Teams for Safe Collaboration“, ownCloud Tech Talk, online, 1. Juni 2022, 25 Minuten, Englisch, moderiert vom ownCloud-Marketing. [Video auf YouTube](https://www.youtube.com/watch?v=ofTePe5h-t8)
{.vortrag}

Damals war ich bei ownCloud Produktmanager. ownCloud ist eine Dateicloud ähnlich wie Dropbox, OneDrive oder Google Drive, aber Open Source und zum Selbstbetreiben, zu Hause oder im eigenen Rechenzentrum. Im Tech Talk ging es um eine Frage, die viele Organisationen hatten: Sie nutzen Microsoft Teams, wollen sensible Dateien aber nicht bei Microsoft speichern. Ich habe gezeigt, was die Integration kann und was nicht, und wie man sie einrichtet.

## Ein Symbol in der Seitenleiste

In der Demo sah man Teams im Browser, mit Chat und Teams wie gewohnt. Links in der Leiste gab es ein neues Symbol. Name und Symbol lassen sich an das eigene Corporate Design anpassen. Ein Klick darauf zeigt einen Button zur Anmeldung mit Azure AD. Nach dem Klick ist man angemeldet, ohne Benutzername und Passwort, weil Single Sign-on greift.

Danach sieht man ownCloud, wie man es kennt, nur eingerahmt von Teams. Um dem Moderator eine Datei aus dem Projektordner zu zeigen, die schon in ownCloud mit ihm geteilt war, habe ich den Link kopiert und in den Chat mit ihm eingefügt. Er klickt darauf und sieht die Datei in seinem ownCloud.

Die Idee dahinter kommt aus der Beobachtung von Nutzern. Viele haben mehr als 20 Browsertabs offen und finden den richtigen nicht mehr. Mit der Integration erreicht man seine Dateien, ohne den Tab zu wechseln. Anders gesagt: Die wichtigsten Werkzeuge liegen unter einem Dach, und das ist in diesem Fall Teams.

## Nur Links im Chat

Auffällig in der Demo: Im Chat erscheint keine Vorschau der Datei. Das ist Absicht. Zieht man eine Datei in den Teams-Chat, landet sie zuerst auf einem Server von Microsoft, und bei manchen Links erzeugt Teams automatisch eine Vorschau. Wir wollten, dass außer dem Link nichts an Microsoft geht. Ziel war volle DSGVO-Konformität, die Daten bleiben auf der eigenen Hardware.

Daraus folgt auch die Kontrolle. Im Freigabedialog von ownCloud habe ich den Zugriff des Moderators mit einem Klick auf den Papierkorb entfernt. Der Link im Chat steht noch da, funktioniert für ihn aber nicht mehr.

## Files-Bereich bleibt, Drag and Drop fehlt

Zwei Wünsche hörten wir oft, und beide gingen nicht. Den Bereich „Files“ in Teams kann ownCloud nicht abschalten, das liegt bei Microsoft. Man kann ihn höchstens lösen, damit er für die Nutzer weniger auffällt. Und Dateien lassen sich nicht aus ownCloud in den Chat ziehen, weil die Integration technisch ein einfacher iFrame ist.

## Voraussetzungen

- Azure Active Directory als Identity Provider
- ownCloud ab Version 10.7
- die ownCloud-Erweiterung OpenID Connect
- die ownCloud Bridge für Teams
- für Single Sign-on die Enterprise Edition von ownCloud. Ohne sie lässt sich die Integration testen, man muss sich dann aber jedes Mal mit Benutzername und Passwort anmelden.

Die Schritte stehen ausführlich in der ownCloud-Dokumentation unter dem Stichwort Teams. Für Admins gibt es außerdem eine App im Microsoft-Store, die durch die Einrichtung führt.

## Fragen aus dem Publikum

Funktioniert das auch mit der Desktop-App von Teams? Ja. Ich hatte die Webversion nur gewählt, weil sich dort das Problem mit den vielen Tabs gut zeigen lässt.

Klappt das Teilen mit Gästen außerhalb der Organisation? Ja. Im Teams-Fenster läuft das normale ownCloud, und man kann dort fast alles tun, was man sonst auch tut, also auch Gäste einladen.

Kann man Office-Dokumente direkt bearbeiten? Ja. In der Demo öffnete ein neues Word-Dokument ein Fenster mit Word Online und speicherte zurück nach ownCloud. Nicht empfehlen würde ich, die Datei für die gemeinsame Bearbeitung in Teams hochzuladen, denn dann liegt sie in Azure. Wer hohe Sicherheitsanforderungen hat, nimmt ohnehin eher Collabora oder ONLYOFFICE auf eigenen Servern.

Ist ein Dateiauswahl-Dialog direkt im Chat geplant, damit man den Link nicht von Hand kopieren muss? Damals nicht, aber die Idee hatten wir auch, und ich habe sie mit ins Team genommen. Auch dann würden nur Links geteilt, keine Dateien.

Kann ownCloud OneDrive als Standardablage in Teams ersetzen, damit Drag and Drop in den Chat wieder geht? Nach meinem Wissen nicht. Das müsste Microsoft zulassen.

Bekommt ein neues Teammitglied automatisch Zugriff auf eine früher geteilte Datei? Das entscheidet ownCloud, nicht Teams. Wer im Ordner eingeladen ist, direkt oder über eine Gruppe wie „Marketing“, kann den Link öffnen. Für alle anderen ist er nutzlos. ownCloud bleibt die einzige Quelle für die Rechte.

## Quellen

- [Tech Talk: Integrate Microsoft Teams for safe collaboration](https://owncloud.com/blogs/tech-talk-integration-with-microsoft-teams/), ownCloud
- [Aufzeichnung des Tech Talks](https://www.youtube.com/watch?v=ofTePe5h-t8), ownCloud, YouTube
- [Integrate ownCloud into Microsoft Teams](https://doc.owncloud.com/server/10.16/admin_manual/configuration/integration/ms-teams.html), ownCloud-Dokumentation
