---
draft: true # temporär ausgeblendet
date: 2026-11-24
title: "KI-Assistenten mit OpenCloud verbinden: der MCP Server"
kicker: "OpenCloud Feature Drop · MCP-Server"
description: "In Dateien steckt viel Wissen, das niemand findet, weil man dafür wissen muss, wo es liegt. Der OpenCloud MCP Server verbindet einen KI-Assistenten mit OpenCloud, der dann sucht, liest, zusammenfasst und auf Wunsch Dateien ablegt oder teilt. Er arbeitet immer mit den Rechten der fragenden Person, legt keine Kopie der Daten an und funktioniert auch mit lokal betriebenen Modellen."
teaser: "Frag deine Dateien, statt sie zu suchen. Der OpenCloud MCP Server verbindet KI-Assistenten mit OpenCloud, mit deinen Rechten und ohne Datenkopie."
themen: [OpenCloud, KI, Souveränität]
image: images/posts/mcp-server.svg
slug: mcp-server
aliases: [/2026/11/mcp-server/]
---

In der Ablage eines Teams steckt nach ein paar Jahren mehr Wissen, als irgendein Mitglied im Kopf behalten kann: Protokolle, in denen Entscheidungen begründet wurden, Angebote mit Preisen, die bereits einmal verhandelt worden sind, Konzepte, die verworfen und später doch wieder gebraucht wurden. Genutzt wird davon wenig, weil sich Wissen in Dateien nur erschließt, wenn man weiß, wo es liegt und wie die Datei heißt. Wer nach 3 Wochen Urlaub zurückkommt, öffnet ein Dokument nach dem anderen, um zu verstehen, was sich getan hat. Die Frage, warum ein Projekt vor 2 Jahren anders entschieden wurde, landet im Zweifel bei jemandem, der damals dabei war, sofern diese Person noch im Haus ist.

Der OpenCloud MCP Server ändert das, indem er die eigene Ablage zum Gesprächspartner macht. Er verbindet einen KI-Assistenten über das Model Context Protocol, einen offenen Standard für die Anbindung von Werkzeugen an Sprachmodelle, mit OpenCloud. Statt Ordner zu durchklicken, fragt man etwa, was in den eigenen To-dos passiert ist oder was sich im Ordner zur Dienstreise nach Lissabon getan hat. Der Assistent listet die zugänglichen Spaces auf, durchsucht sie, liest die passenden Dateien und fasst zusammen, was er gefunden hat. Er kann auch handeln, wenn man ihn darum bittet: ein Angebot im richtigen Ordner ablegen, es lesend mit einem Team teilen oder die Fassung des Budgets vom vergangenen Montag zurückholen. Die 57 Werkzeuge des Servers decken Spaces, Dateien, Suche, Papierkorb, Versionen, Freigaben, Personen, Tags, Aktivitäten und Office-Apps ab. Dokumente lassen sich als Ressourcen abonnieren, sodass ein Client erfährt, wenn sich eines ändert.

{{< figure src="/images/posts/mcp-server/ablauf.svg" width="520" alt="Animation: Du fragst im Chat mit deiner eigenen KI, was in „Lissabon“ neu ist. Der Chat ruft den MCP Server mit deinem Token auf, der Server bedient die OpenCloud-APIs in deinem Namen. OpenCloud liefert nur Dateien aus Spaces, auf die du Zugriff hast, ein Space ohne Zugriff bleibt verschlossen. Der Server behält keine Kopie. Das Ergebnis geht zurück und der Chat antwortet mit einem Link zu 3 neuen Dateien." caption="So läuft eine Frage: Der MCP Server ruft OpenCloud in deinem Namen auf und behält nichts." >}}

## Mehrere Quellen in einer Antwort

Wie viel ein solcher Assistent leistet, hängt davon ab, wie viele Systeme er erreicht, weil das Modell die Werkzeuge verschiedener Server miteinander verbindet. Läuft neben OpenCloud ein MCP-Server für das Ticketsystem oder den Kalender, kann der Assistent die Unterlagen zum nächsten Termin aus OpenCloud holen, mit den offenen Tickets abgleichen und daraus eine Vorbereitung schreiben, ohne dass jemand eine eigene Integration bauen müsste. Eine eigene Chat-Oberfläche hat OpenCloud deshalb nicht, denn die meisten Organisationen haben bereits eine, in der OpenCloud zu einer Quelle unter mehreren wird.

Als Gegenstelle kommen Claude, Chat-Oberflächen wie LibreChat und Open WebUI sowie lokal betriebene Modelle in Frage, etwa über Ollama oder vLLM; in Tests liefern auch offene Modelle wie Qwen brauchbare Ergebnisse. Wer kein Dokument an einen externen Anbieter senden will, betreibt Modell, Chat-Oberfläche und OpenCloud im eigenen Rechenzentrum und bekommt dieselben Werkzeuge. Viele Organisationen schalten einen Router wie LiteLLM zwischen Oberfläche und Modell, um Budgets und Nutzung pro Team zu steuern. In diese Architektur fügt sich der MCP-Server als weiterer Baustein ein.

## Keine Kopie, eigene Rechte, Read-only

Einem Assistenten die eigene Ablage zu öffnen, kommt nur in Frage, wenn dabei die über Jahre gepflegten Berechtigungen gelten. Manche KI-Dienste laden Dokumente in einen Index des KI-Anbieters, wo sie als Kopie mit eigenen Zugriffsregeln weiterleben, getrennt von den Berechtigungen der Organisation. Der OpenCloud MCP Server legt weder einen Index noch einen Cache noch eine Hintergrundkopie an. Er ruft OpenCloud in dem Moment auf, in dem eine Frage es erfordert, immer als die Person, die fragt, weshalb der Assistent nur das sieht, was diese Person in der Weboberfläche sehen würde. Ein Space, auf den sie keinen Zugriff hat, bleibt auch für das Modell unsichtbar.

Betreiber können den Spielraum weiter begrenzen. Mit `--read-only` beschränkt sich der Server auf Werkzeuge, die nichts verändern, mit `--toolsets` auf einzelne Gruppen, etwa nur Suche und Lesen. Diese Grenzen setzt der Server selbst, sodass ein Client sie nicht umgehen kann. Jedes Werkzeug trägt eine Kennzeichnung, ob es liest, hinzufügt oder löscht, damit der Chat-Client vor jeder Änderung um Bestätigung bitten kann. Ausgelassen sind die Verwaltung von Benutzern und Gruppen, App-Tokens, Passwörter und Sperren, weil ein Assistent weder Konten anlegen noch Zugangsdaten verändern soll. Aufrufe mit dem Token einer Person gehen ausschließlich an die konfigurierte OpenCloud, Weiterleitungen zu anderen Hosts verwirft der Server, bevor sie ihn verlassen.

Im Team meldet sich jede Person einzeln an, statt dass ein zentraler Zugang mit weitreichenden Rechten für alle spricht. Möglich macht das die Fassung der MCP-Spezifikation vom 28. Juli 2026, die das Protokoll zustandslos gemacht hat: Jeder Request trägt seine eigene Anmeldung. Der Chat-Client erhält ein Token vom Identity Provider der Organisation. Der Server prüft es und tauscht es dort gegen ein Token für OpenCloud (Token Exchange nach RFC 8693). Weil sich der Server zwischen 2 Requests nichts merkt, läuft er hinter einem gewöhnlichen Load Balancer. Voraussetzung ist ein Identity Provider, der den Token Exchange beherrscht, etwa Keycloak, authentik oder Rauthy, denn der in OpenCloud eingebaute Provider kann das nicht. Ohne einen solchen Provider bleiben App-Tokens, die jede Person in OpenCloud selbst anlegt und jederzeit widerrufen kann.

{{< klickstrecke "Ein App-Token anlegen" >}}
{{< schritt src="/images/posts/mcp-server/apptoken-1-anlegen.png" alt="Dialog „Create a new app token“ mit „Note: Claude Desktop“ und einem Ablaufdatum am 31. März 2027, rechts unten „Confirm“." >}}Im Konto unter „App Tokens“ auf „New“, eine Notiz und ein Ablaufdatum eintragen.{{< /schritt >}}
{{< schritt src="/images/posts/mcp-server/apptoken-2-token.png" alt="Hinweis „Your app token has been successfully created. This is the only time it will be displayed“, darunter das unkenntlich gemachte Token mit Kopier-Symbol und „Expires on: Mar 31, 2027“." >}}Das Token erscheint nur dieses eine Mal (hier unkenntlich gemacht).{{< /schritt >}}
{{< schritt src="/images/posts/mcp-server/apptoken-3-liste.png" alt="Liste „App Tokens“ mit dem Eintrag „Claude Desktop“, Erstell- und Ablaufdatum, Status „Active“ und einem Papierkorb-Symbol unter „Actions“." >}}In der Liste lässt sich das Token jederzeit über das Papierkorb-Symbol löschen.{{< /schritt >}}
{{< /klickstrecke >}}

## Ausprobieren

Für einen ersten Eindruck genügt eine einzelne Person mit einem App-Token. In Claude Desktop öffnet man das MCP-Bundle aus dem Release und gibt Adresse, Benutzer und Token ein, die anschließend im Schlüsselbund des Systems liegen; für andere Clients gibt es Binärdateien für Linux, macOS und Windows. Das Repository enthält außerdem eine Demo, die OpenCloud, einen Identity Provider, den MCP-Server und LibreChat per Docker Compose lokal startet und mit Spaces, Dateien und Personen befüllt, sodass sich die Beispielfragen ohne eigene Daten stellen lassen.

Der Server ist ein eigenes Projekt im Lab-Status, für Tests und Evaluation gedacht und mit OpenCloud 9.0.0 erprobt, ältere Versionen unterstützt er nicht; Version 1.0.0 steht an. In Arbeit sind MCP Apps, mit denen der Assistent Ergebnisse als interaktive Ansichten im Chat zeigt, etwa die Spaces mit ihrer Belegung oder eine Dateivorschau, aus der ein Klick direkt in OpenCloud führt.

## Quellen

- [OpenCloud MCP Server: README](https://github.com/opencloud-eu/opencloud-mcp/blob/main/README.md), GitHub
- [OpenCloud MCP Server: Sign-in](https://github.com/opencloud-eu/opencloud-mcp/blob/main/docs/sign-in.md), GitHub
- [OpenCloud MCP Server: Tools](https://github.com/opencloud-eu/opencloud-mcp/blob/main/docs/tools.md), GitHub
- [feat: show the tools' results in mcp apps views](https://github.com/opencloud-eu/opencloud-mcp/pull/24), GitHub
