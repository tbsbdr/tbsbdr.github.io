---
date: 2022-10-29
title: "Rechnet sich das auch für Sie?"
kicker: "37signals verlässt die Cloud"
description: "Heinemeier Hanssons Cloud-Ausstieg bei 37signals lohnt sich nur bei stabiler Last und eigenem Betriebsteam, für Mittelständler bleibt sie meist günstiger."
categories: [Tech, Markt, Souveränität]
slug: rechnet-sich-das-auch-fuer-sie
---

Mehr als eine halbe Million Dollar im Jahr zahlt 37signals an Amazon allein für die Datenbank- und Suchdienste, auf denen der E-Mail-Dienst HEY läuft. David Heinemeier Hansson, Mitgründer des Unternehmens und Erfinder von Ruby on Rails, hält diese Summe in einem Text vom 19. Oktober für absurd und fragt, wie viele leistungsstarke Server man sich für dieses Budget jedes Jahr kaufen könnte. Seine Folgerung steht im Titel: 37signals verlässt die Cloud. Computer zu mieten sei für mittelgroße Unternehmen mit stabilem Wachstum meistens ein schlechtes Geschäft, die versprochenen Einsparungen durch geringere Komplexität hätten sich nie eingestellt.

Der Text hat sich so schnell verbreitet, dass 37signals ihm zwei Tage später eine eigene Folge seines Podcasts REWORK gewidmet hat. Heinemeier Hansson trifft einen Nerv, weil er ausspricht, was viele Unternehmen beim Blick auf ihre Rechnungen ahnen, wobei er es mit einer Absage an das Selbstverständnis einer gesamten Branche verbindet. Die Cloud sei ein „wunderbarer Marketing-Coup“ gewesen, verkauft mit Vergleichen wie dem, dass man schließlich auch kein eigenes Kraftwerk betreibe. Amazon verdiene mit der Vermietung von Servern bei einer Gewinnmarge von fast 30 Prozent prächtig.

## Zwei Enden eines Spektrums

Wer den Text genauer liest, findet darin weniger eine Generalabrechnung als eine Fallunterscheidung. Die Cloud sei an zwei Enden eines Spektrums unschlagbar, schreibt Heinemeier Hansson. Am einen Ende stehen Anwendungen, die so klein und so wenig genutzt sind, dass vollständig verwaltete Dienste die Komplexität tatsächlich verringern. Am anderen Ende stehen Anwendungen mit stark schwankender Last, deren Grundbedarf nur einen Bruchteil der Spitzen ausmacht oder bei denen niemand weiß, ob morgen zehn oder hundert Server gebraucht werden. Beim Start von HEY hat 37signals das selbst erlebt, als sich in drei Wochen 300.000 Nutzer anmeldeten statt der 30.000, die für sechs Monate erwartet worden waren.

Für Basecamp und für HEY im heutigen Zustand gilt keines von beidem. Die Last ist vorhersehbar, das Wachstum gleichmäßig, Spitzen wie ein Black Friday im Onlinehandel gibt es nicht. Im Podcast nennt Heinemeier Hansson die Größenordnung, um die es geht: ein Unternehmen mit gut 80 Beschäftigten, mehr als 100.000 Kunden und einem Betriebsteam von etwa zehn Personen. Hinzu kommt ein Zeithorizont, den wenige Firmen haben. 37signals besteht seit über zwanzig Jahren, ist seit Beginn profitabel und kann einen Server über drei, fünf oder sieben Jahre abschreiben. Für Unternehmen, auf die das zutrifft, ist die Cloud nach seiner Rechnung eine Erdbebenversicherung für ein Haus, das weit entfernt von jeder Verwerfungslinie steht.

Die Rechnung ist plausibel. Sie steht auch nicht allein. Der Investor Andreessen Horowitz hat im vergangenen Jahr vorgerechnet, dass die Rückverlagerung von Lasten aus der öffentlichen Cloud nach übereinstimmender Schätzung mehrerer Fachleute ein Drittel bis die Hälfte der bisherigen Kosten verursacht. Dropbox hat nach dieser Analyse in den zwei Jahren vor seinem Börsengang durch den Umbau seiner Infrastruktur 75 Millionen Dollar eingespart. Die Autoren haben dafür eine Formel gefunden, die das Dilemma genauer fasst als jede Grundsatzposition: Verrückt sei, wer nicht in der Cloud anfängt, verrückt aber auch, wer dort bleibt.

## Die Voraussetzung, die im Kleingedruckten steht

Der Satz, auf den es für die meisten Leser ankommt, steht etwas versteckt. Heinemeier Hansson bestreitet, dass Unternehmen seiner Größe durch den Umzug in die Cloud ihr Betriebsteam nennenswert verkleinern konnten. Für 37signals ist das ein Argument gegen die Cloud, weil das Personal ohnehin da ist und ebenso gut eigene Maschinen betreuen kann wie die von Amazon oder Google. Er spricht ausdrücklich von Fachleuten, die ihre Fähigkeiten genauso für den Betrieb eigener Hardware einsetzen könnten.

Für ein Unternehmen, das dieses Team nie hatte, kehrt sich das Argument um. Ein Maschinenbauer mit einem Kundenportal, ein Softwarehaus mit dreißig Beschäftigten, das seine Branchenlösung als Dienst anbietet, eine Verwaltung mit einer kleinen IT-Abteilung: Sie alle zahlen den Aufschlag der Cloud nicht nur für Rechenleistung, sondern für Menschen, die nachts Sicherheitslücken schließen, Festplatten tauschen, Datenbanken spiegeln und bei einem Ausfall wissen, was zu tun ist. Wer diese Arbeit selbst übernehmen will, braucht nicht ein paar Server, sondern ein Team, das auf dem Arbeitsmarkt schwer zu finden ist und das mehrere Personen umfassen muss, damit Urlaub und Krankheit nicht zum Betriebsrisiko werden. Die Ersparnis, die 37signals erwartet, entsteht genau dort, wo dieses Team bereits existiert.

Auch die Lastkurve lässt sich nicht für jeden übertragen. Ein Händler mit Saisongeschäft, ein Anbieter, dessen Kunden ihre Abschlüsse am Monatsende rechnen, ein junges Produkt, dessen Wachstum niemand vorhersagen kann: Für sie ist die Flexibilität, die Heinemeier Hansson für sich selbst als überteuerte Versicherung beschreibt, ein echter Wert. Die Rechenaufgabe, die er vorführt, ist richtig gestellt. Sie geht für die meisten Mittelständler anders aus als für 37signals.

## Abhängigkeit ist eine andere Frage

Heinemeier Hansson verbindet seine Kostenrechnung mit einem zweiten Argument. Es erscheine ihm tragisch, dass das dezentral gedachte Internet inzwischen zu großen Teilen auf Rechnern einer Handvoll Konzerne laufe, sodass beim Ausfall einer großen AWS-Region gefühlt das halbe Netz offline gehe. Dieser Befund ist richtig, er führt aber nicht zwingend in den eigenen Keller. Wer sich aus Sorge um Abhängigkeit oder um den Zugriff US-amerikanischer Behörden von einem Hyperscaler lösen will, braucht dafür kein eigenes Rechenzentrum. Es genügt ein anderer Vermieter, etwa ein europäischer Anbieter, der Server, Datenbanken oder Kubernetes zu planbaren Preisen bereitstellt, oder eine Architektur, die auf offenen Standards beruht und sich deshalb ohne Neuentwicklung umziehen lässt. Wem man vertraut und wer die Maschinen betreibt, sind zwei verschiedene Entscheidungen.

Bemerkenswert an 37signals ist deshalb weniger der Schritt selbst als die Offenheit, mit der das Unternehmen seine Rechnung vorlegt. Lange galt es als rückständig, die Cloud überhaupt in Frage zu stellen. Wer heute nachrechnet, ob sich eine stabile Grundlast auf eigener oder gemieteter dedizierter Hardware günstiger betreiben lässt, folgt keiner Ideologie, sondern macht seine Hausaufgaben. Das Ergebnis sollte allerdings nicht vorher feststehen. Für viele Unternehmen im Mittelstand wird es lauten, dass die Cloud teuer ist, das eigene Betriebsteam aber teurer wäre.

## Quellen

- [Why we're leaving the cloud](https://world.hey.com/dhh/why-we-re-leaving-the-cloud-654b47e0), David Heinemeier Hansson, HEY World, 2022-10-19
- [Leaving the Cloud](https://37signals.com/podcast/leaving-the-cloud/), REWORK (37signals) mit David Heinemeier Hansson und Eron Nicholson, 2022-10-21
- [The Cost of Cloud, a Trillion Dollar Paradox](https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/), Sarah Wang und Martin Casado, Andreessen Horowitz, 2021-05-27
