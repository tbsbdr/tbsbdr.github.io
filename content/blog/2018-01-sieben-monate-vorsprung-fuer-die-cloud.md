---
date: 2018-01-28
title: "Sieben Monate Vorsprung für die Cloud"
kicker: "Meltdown"
description: "Microsoft und Google kannten Meltdown sieben Monate vorab und patchten ihre Clouds sofort, während eigene Rechenzentren noch auf das BIOS-Update warten."
categories: [Tech, Cloud]
slug: sieben-monate-vorsprung-fuer-die-cloud
---

Um 15:30 Uhr pazifischer Zeit begann Microsoft am 3. Januar damit, die virtuellen Maschinen seiner Azure-Kunden neu zu starten, die noch nicht aktualisiert waren. Der größte Teil der Infrastruktur, so stand es am selben Tag im Azure-Blog, sei zu diesem Zeitpunkt bereits gegen die Sicherheitslücke geschützt, viele Kunden hätten in den Wochen zuvor eine Wartungsankündigung erhalten und ihre Maschinen längst neu gestartet. Google meldete für seine Cloud-Plattform, sie sei gegen alle bekannten Angriffswege aktualisiert worden, mit einer Technik, die laufende Maschinen auf andere Hosts verschiebt, ohne dass Kunden Wartungsfenster oder Neustarts hinnehmen mussten. Erst danach erfuhr die Öffentlichkeit, worum es ging.

Am selben 3. Januar veröffentlichte Jann Horn von Googles Sicherheitsteam Project Zero die Beschreibung einer Klasse von Angriffen, die das spekulative Ausführen von Befehlen in modernen Prozessoren ausnutzen. Parallel stellten Forscher aus Graz und von der Firma Cyberus Technology, die dieselben Lücken unabhängig gefunden hatten, ihre Arbeiten unter den Namen Meltdown und Spectre vor. Meltdown, heißt es auf deren Projektseite, breche die grundlegendste Trennung zwischen Anwendungen und Betriebssystem auf, sodass ein Programm den Speicher anderer Programme und des Systemkerns lesen kann. Betroffen sei potenziell jeder Intel-Prozessor mit Out-of-Order-Ausführung, also nahezu jeder seit 1995. Gemeldet hatte Project Zero das Problem an Intel, AMD und ARM bereits am 1. Juni 2017.

## Der Einwand, der zuerst kommt

Die naheliegende Lesart dieser Nachricht spricht gegen die Cloud. Sie hat einen sachlichen Kern. Die Forscher schreiben selbst, je nach Infrastruktur eines Cloud-Anbieters könne es möglich sein, Daten anderer Kunden zu stehlen. Gefährdet seien Anbieter mit Intel-Prozessoren und einer bestimmten Form der Xen-Virtualisierung ohne Patches sowie Anbieter, die Kunden lediglich in Containern auf einem gemeinsamen Kernel trennen. Wer seine Anwendungen auf einem Hyperscaler betreibt, teilt sich Prozessoren mit Fremden, deren Absichten er nicht kennt. Die Trennung der Mandanten war immer ein Versprechen der Software. Meltdown zeigt, dass die Hardware darunter weniger sauber trennt, als alle angenommen hatten.

Aus diesem Befund folgt allerdings nur, dass geteilte Hardware ein Angriffsziel ist. Ob ein eigenes Rechenzentrum besser geschützt ist, hängt an einer anderen Frage, nämlich daran, wer eine solche Lücke wie schnell schließen kann. Bei dieser Frage schneidet der Serverraum im eigenen Haus schlechter ab als die Cloud.

## Sieben Monate Vorsprung

Zwischen der Meldung an die Chiphersteller und der Veröffentlichung lagen sieben Monate, in denen ein kleiner Kreis unter Verschwiegenheit an Gegenmaßnahmen arbeitete. Microsoft schreibt in einem Beitrag vom 9. Januar offen, man habe zusammen mit anderen Firmen der Branche vor mehreren Monaten unter einer Geheimhaltungsvereinbarung von der Schwachstelle erfahren und sofort begonnen, die eigene Cloud-Infrastruktur zu aktualisieren. Google beschreibt den Ablauf ähnlich. Die Betreiber der großen Clouds saßen damit im Raum, als die Lösung entstand. Sie konnten ihre Systeme schützen, bevor ein Angreifer überhaupt wusste, wonach er suchen sollte.

Ein mittelständisches Unternehmen mit eigenen Servern im Keller oder bei einem regionalen Hoster gehörte diesem Kreis in aller Regel nicht an. Für diese Kunden beginnt die Arbeit am 3. Januar, wobei sie deutlich zäher verläuft. Derselbe Microsoft-Beitrag erklärt, was für Server im eigenen Haus zu tun ist. Neben den Updates für Windows braucht es neue Mikrocode-Versionen für den Prozessor, die der Chiphersteller an die Hersteller der Server liefert, welche wiederum selbst entscheiden, wann und auf welchem Weg sie diese an ihre Kunden weitergeben. Bei Windows Server, vor allem bei Anwendungen mit vielen Ein- und Ausgabeoperationen, rechnet Microsoft mit spürbaren Leistungseinbußen, weshalb Administratoren für jede Instanz zwischen Sicherheit und Geschwindigkeit abwägen sollen. Wer dagegen auf Azure arbeite, müsse für die Trennung von anderen Kunden nichts unternehmen, weil diese Updates auf allen Servern bereits eingespielt seien.

Man muss diese Darstellung nicht für uneigennützig halten, um ihren Kern zu erkennen. Ein Hyperscaler betreibt eine riesige Zahl gleichartiger Maschinen, verfügt über Werkzeuge, mit denen er sie ohne Ausfall nacheinander aktualisiert. Er beschäftigt Leute, deren einzige Aufgabe darin besteht, solche Fälle vorzubereiten. Ein IT-Leiter mit drei Mitarbeitern wartet auf ein BIOS-Update des Serverherstellers, testet es am Wochenende und hofft, dass die Leistungseinbußen seine Datenbank nicht ausbremsen.

## Was Zahlen über das eigene Rechenzentrum sagen

Die Annahme, Daten seien im eigenen Haus grundsätzlich sicherer, ließ sich vor Meltdown ebenfalls schlecht belegen. Im Cloud Monitor 2017 von KPMG und Bitkom Research gaben 22 Prozent der befragten Unternehmen an, in den vergangenen zwölf Monaten Sicherheitsvorfälle in ihren internen Systemen gehabt zu haben. Unter den Nutzern von Public-Cloud-Diensten berichteten 19 Prozent von Vorfällen. Das beweist nicht, dass die Cloud sicherer ist, weil sich die Fragen auf unterschiedliche Systeme beziehen und Selbstauskünfte wenig über unentdeckte Angriffe verraten. Es zeigt aber, dass der Rechner im eigenen Keller keinen Schutz bietet, der aus seiner Lage folgt.

Gerhard Wohland und Matthias Wiemeyer unterscheiden in ihren „Denkwerkzeugen der Höchstleister“ zwischen Kern- und Schalenkompetenz. Schale ist alles, was sich über einen funktionierenden Markt kaufen lässt, Kern ist der Rest. Die Grenze zwischen beidem zieht nach ihrer Darstellung nicht das Management. „Was Schale und was Kern ist, entscheidet also der Markt, nicht das Unternehmen.“ (S. 63) Wer Schale selbst produziert, verschwendet nach dieser Logik Kraft, die im Kern fehlt. Das Patchen von Hypervisoren, das Einspielen von Mikrocode und das Verschieben laufender Maschinen zwischen Hosts sind Leistungen, die mehrere Anbieter im Wettbewerb anbieten. Für einen Hersteller von Maschinensteuerungen oder Fachsoftware gehören sie zur Schale. Meltdown macht sichtbar, wie teuer es ist, diese Schale selbst zu betreiben, wenn sie plötzlich Aufmerksamkeit verlangt, die niemand eingeplant hat.

## Was bleibt offen

Ausgestanden ist die Sache damit nicht. Spectre ist nach Einschätzung der Forscher schwerer auszunutzen, aber auch schwerer zu beheben. Es betrifft nicht nur Intel, sondern auch Prozessoren von AMD und ARM. Die Leistungskosten der Gegenmaßnahmen treffen Cloud-Kunden ebenso wie Betreiber eigener Server, nur dass sie in der Cloud in der Rechnung auftauchen und nicht im Ärger über eine langsame Anwendung. Abhängig bleibt man ebenfalls, denn wer die Schale kauft, verlässt sich darauf, dass der Lieferant seine Arbeit macht. Der Ausfall von Amazons Speicherdienst S3 Ende Februar 2017, ausgelöst durch einen Eingabefehler bei Wartungsarbeiten, hat gezeigt, dass auch große Anbieter Fehler machen.

Für die Frage, wo ein mittelständisches Unternehmen seine Software betreiben sollte, verschiebt Meltdown die Gewichte trotzdem in eine Richtung. Sicherheit ist bei Lücken dieser Art eine Frage des Zugangs zu Wissen, das vor der Veröffentlichung in kleinen Kreisen geteilt wird, sowie der Fähigkeit, auf dieses Wissen in großem Maßstab zu reagieren. Beides haben die Hyperscaler, beides fehlt den meisten eigenen Rechenzentren. Wer in diesem Monat noch auf das BIOS-Update für seine Server wartet, hat eine Antwort auf die Frage erhalten, ob die Kontrolle über die eigene Hardware tatsächlich mehr Sicherheit bringt.

## Quellen

- [Reading privileged memory with a side-channel](https://googleprojectzero.blogspot.com/2018/01/reading-privileged-memory-with-side.html), Jann Horn, Google Project Zero, 2018-01-03
- [Meltdown and Spectre](https://meltdownattack.com/) (Projektseite der Forscher, ohne eigenes Datum), 2018-01-03
- [Securing Azure customers from CPU vulnerability](https://azure.microsoft.com/en-us/blog/securing-azure-customers-from-cpu-vulnerability/), Microsoft Azure Blog, 2018-01-03
- [What Google Cloud, G Suite and Chrome customers need to know about the industry-wide CPU vulnerability](https://www.blog.google/topics/google-cloud/what-google-cloud-g-suite-and-chrome-customers-need-know-about-industry-wide-cpu-vulnerability/), Ben Treynor Sloss, Google, 2018-01-03
- [Understanding the performance impact of Spectre and Meltdown mitigations on Windows Systems](https://www.microsoft.com/en-us/security/blog/2018/01/09/understanding-the-performance-impact-of-spectre-and-meltdown-mitigations-on-windows-systems/), Microsoft Security Blog, 2018-01-09
- [Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1) Region](https://aws.amazon.com/message/41926/), Amazon Web Services, 2017-03-02 (Ereignis am 2017-02-28)
- [65 Prozent verwenden Software, Speicher oder Rechenleistung aus der Wolke](https://www.bitkom.org/Presse/Presseinformation/Nutzung-von-Cloud-Computing-in-Unternehmen-boomt.html) (Cloud Monitor 2017), Bitkom, 2017-03-14
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
