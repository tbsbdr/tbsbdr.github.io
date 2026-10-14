---
date: 2020-06-27
title: "Der Staat kann Open Source – wenn er sich festlegt"
kicker: "Corona-Warn-App"
description: "Die offen entwickelte Corona-Warn-App zeigt im Vergleich zu Gaia-X, dass der Staat Open Source liefern kann, wenn er sich auf ein Produkt festlegt."
categories: [Souveränität, Open Source]
slug: der-staat-kann-open-source-wenn-er-sich-festlegt
---

Am 4. Juni haben Deutschland und Frankreich Gaia-X offiziell gestartet. Wirtschaftsminister Peter Altmaier nannte das Projekt bei der Vorstellung einen „Moonshot der Digitalpolitik“ und das „vielleicht wichtigste digitale Bestreben einer Generation“. Zwölf Tage später stellte die Bundesregierung die Corona-Warn-App vor. Am Tag danach meldeten SAP und Telekom, die App sei bereits mehr als sechs Millionen Mal heruntergeladen worden. Ihr Quellcode liegt auf GitHub, wo ihn jeder lesen, prüfen und kommentieren kann.

Dass ausgerechnet ein Softwareprojekt der Bundesregierung in diesem Monat als Beispiel für gelungene Digitalpolitik dient, war im April nicht abzusehen. Damals setzte die Regierung auf das Konzept des Konsortiums PEPP-PT, bei dem Kontaktdaten zentral auf einem Server ausgewertet worden wären. Wissenschaftler und Organisationen der Zivilgesellschaft kritisierten den Ansatz, weil eine zentrale Datensammlung missbraucht werden kann, sobald sie existiert. Ende April schwenkte die Regierung auf das dezentrale Modell um, bei dem die Begegnungsdaten auf den Telefonen bleiben. Mit der Entwicklung wurden SAP und die Telekom beauftragt, die nach eigener Darstellung rund fünfzig Tage später fertig waren.

## Offenheit als Eigenschaft des Produkts

Markus Beckedahl, der die Digitalpolitik der Bundesregierung auf netzpolitik.org seit Jahren kritisch begleitet, hat am Vortag des Starts einen Kommentar veröffentlicht, dessen Titel für dieses Medium ungewöhnlich ist: „Vieles doch noch richtig gemacht“. Was viele Jahre gefordert und fast nie umgesetzt worden sei, schreibt er, sei auf einmal möglich gewesen. Die App und das System um sie herum stehen als Open-Source-Software zur Verfügung, potenzielle Fehler werden öffentlich gemeldet und behoben. Der Prozess könne eine Blaupause für künftige IT-Projekte des Bundes werden.

Wie diese Offenheit organisiert wurde, hat Axel Sturm von SAP Mitte Mai beschrieben. Seit Anfang jener Woche war auf GitHub die Rahmenbeschreibung des Projekts einsehbar, der Code sollte Schritt für Schritt folgen, nach dem Grundsatz „publish often and early“. Als Grund für diesen Weg nennt der Beitrag das Vertrauen und die Akzeptanz der Bevölkerung, auf die eine App zur Kontaktverfolgung angewiesen ist, solange ihre Nutzung freiwillig bleibt. Offenheit war in diesem Projekt damit eine Produkteigenschaft, ohne die das Produkt seinen Zweck verfehlt hätte.

Wie groß die Beteiligung von außen war, lässt sich weniger leicht sagen, als die Pressemitteilungen nahelegen. Anfang Juni verbreiteten mehrere Medien eine Angabe der Telekom, wonach 65.000 Software-Expertinnen und -Experten den Code angesehen und Verbesserungen vorgeschlagen hätten. Lennart Mühlenmeier hat auf netzpolitik.org nachgewiesen, dass es sich um einzelne Besucher der Seite handelte. Bis dahin waren 260 Fehlermeldungen und 285 Änderungsvorschläge eingegangen. Diese Zahlen sind kleiner und aussagekräftiger. Sie deuten darauf hin, dass auch Menschen außerhalb der beauftragten Unternehmen den Code gelesen und Probleme gemeldet haben, die sonst womöglich erst nach dem Start aufgefallen wären. Nach Angaben von SAP bescheinigt das Bundesamt für Sicherheit in der Informationstechnik dem Code eine hohe Qualität. Alle kritischen Schwachstellen, die das Amt während der offenen Entwicklung festgestellt habe, seien zeitnah behoben worden.

## Der Teil, der nicht offen ist

Gegen die These, hier zeige sich staatliche Souveränität, gibt es einen gewichtigen Einwand. Die Erkennung von Begegnungen, also die Kernfunktion der App, steckt in einem Framework, das Apple und Google im April angekündigt haben und inzwischen auf den Telefonen bereitstellen. Seine Implementierung ist nicht öffentlich. Welche Länder diese Schnittstelle nutzen dürfen und unter welchen Bedingungen, legen die beiden Konzerne fest. Ein Leser hat Beckedahl in den Kommentaren entgegengehalten, die Apps seien zugespitzt nur Benutzeroberflächen um diese Schnittstelle.

Der Einwand ist berechtigt, er trifft aber eine andere Ebene. Dass Apple und Google auf Smartphones über die Bedingungen bestimmen, unter denen Software läuft, gilt für jede App, seit es App-Stores gibt. Kein Staat ändert das mit einem einzelnen Projekt. Was ein Staat in dieser Lage entscheiden kann, hat die Bundesregierung entschieden: welche Architektur die App verwendet, wo Daten liegen, wer den Code besitzt und wer ihn prüfen darf. Diese Entscheidungen sind öffentlich nachvollziehbar und lassen sich revidieren. Souveränität in einem Markt, den andere beherrschen, kann deshalb nur heißen, die Abhängigkeiten zu kennen, sie zu begrenzen und alles, was man selbst in der Hand hat, so zu bauen, dass andere es überprüfen und notfalls übernehmen können.

## Gaia-X bleibt ein Regelwerk

Gaia-X verfolgt dieselbe Absicht auf anderem Weg. Als die Bundesregierung das Projekt im vergangenen Oktober auf dem Digital-Gipfel vorstellte, betonte sie, keine eigene Cloud gegen Amazon und Google aufbauen zu wollen. Stattdessen sollten gemeinsame Spezifikationen entstehen, mit denen europäische Anbieter eigene Angebote vernetzen können. Die Spezifikationen sollten in diesem Jahr feststehen, erste Anwendungen im nächsten Jahr folgen. Beim Start im Juni standen große Namen von der Telekom bis Siemens auf der Liste der Beteiligten, aber es gab noch nichts, was ein Unternehmen oder eine Verwaltung nutzen könnte. Beckedahl erinnerte in seinem Kommentar zum Start an Quaero, das deutsch-französische Konsortium, das einst eine europäische Konkurrenz zu Google werden sollte. Immerhin, schreibt er, solle diesmal alles mit Open Source und offenen Standards entstehen, sodass sich die Ergebnisse auch im Fall eines Scheiterns weiterverwenden ließen.

Fair ist der Vergleich nur bedingt, weil eine föderierte Dateninfrastruktur ein größeres Vorhaben ist als eine App. Er zeigt trotzdem, worin sich die beiden Projekte unterscheiden. Die Corona-Warn-App hatte Nutzer, einen Termin und eine Aufgabe, an der sich jede Entscheidung messen ließ. Gaia-X hat Beteiligte, Ankündigungen und künftige Spezifikationen für Produkte, die andere bauen sollen. Souveränität entsteht im zweiten Fall erst, wenn jemand diese Produkte tatsächlich baut, während sie im ersten Fall mit dem Code bereits vorliegt.

Dass der Staat Open Source kann, zeigt sich im Juni nicht nur an der App. Am 19. Juni hat die Landesregierung von Schleswig-Holstein im Landtag ihren Bericht zur Nutzung von Open-Source-Software vorgestellt. Die Verwaltung des Landes mit rund 25.000 Beschäftigten soll schrittweise von Microsoft Office auf LibreOffice umsteigen, die Lizenzen sind bereits eingefroren. Auch das ist ein Plan mit Datum und mit Nutzern, keine Absichtserklärung über die digitale Souveränität einer Generation.

Ob die App ihre epidemiologische Aufgabe erfüllt, lässt sich nach zwei Wochen nicht sagen. Als Verfahren zeigt sie bereits, dass eine Bundesregierung ein Softwareprodukt in kurzer Zeit offen entwickeln lassen kann, wenn sie sich auf ein Produkt festlegt statt auf ein Programm.

## Quellen

- [Kommentar zur Corona-App: Vieles doch noch richtig gemacht](https://netzpolitik.org/2020/vieles-doch-noch-richtig-gemacht/), Markus Beckedahl, netzpolitik.org, 2020-06-15
- [Gaia-X: Unter Mondlandung gehts nicht](https://netzpolitik.org/2020/unter-mondlandung-gehts-nicht/), Markus Beckedahl, netzpolitik.org, 2020-06-05
- [In knapp 50 Tagen programmiert: Telekom und SAP veröffentlichen Corona-Warn-App](https://news.sap.com/germany/2020/06/veroeffentlichung-corona-warn-app/), SAP News Center, 2020-06-17
- [Wochenrückblick KW 18: Bundesregierung vollzieht Kehrtwende](https://netzpolitik.org/2020/bundesregierung-vollzieht-kehrtwende/), Dominic Lammar, netzpolitik.org, 2020-05-01
- [Corona-Warn-App Entwicklung: “Publish often and early”](https://news.sap.com/germany/2020/05/corona-warn-app-entwicklung-axel-sturm/), SAP News Center, 2020-05-15
- [Steile Behauptung: Nein, keine 65.000 Software-Entwickler überprüften die Corona-Warn-App](https://netzpolitik.org/2020/nein-keine-65-000-software-entwickler-ueberprueften-die-corona-warn-app/), Lennart Mühlenmeier, netzpolitik.org, 2020-06-05
- [Apple and Google partner on COVID-19 contact tracing technology](https://www.apple.com/newsroom/2020/04/apple-and-google-partner-on-covid-19-contact-tracing-technology/), Apple Newsroom, 2020-04-10
- [Digitalgipfel: Die datensouveräne Wollmilch-Cloud](https://www.heise.de/news/Digitalgipfel-Die-datensouveraene-Wollmilch-Cloud-4571916.html), Torsten Kleinz, heise online, 2019-10-29
- [Landesregierung stellt Open-Source-Bericht im Landtag vor](https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/V/Presse/PI/2020/0620/200619_opensource.html), Landesregierung Schleswig-Holstein, 2020-06-19
