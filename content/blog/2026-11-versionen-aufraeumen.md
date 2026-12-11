---
draft: true # temporär ausgeblendet
date: 2026-11-14
title: "Version Cleanup: alte Versionen automatisch ausdünnen"
kicker: "OpenCloud Feature Drop · Versionen aufräumen"
description: "OpenCloud hebt jede Fassung einer Datei auf, damit sich jeder Fehler zurücknehmen lässt, bisher allerdings ohne Grenze. Ab Version 9.3.0 dünnt eine Strategie alte Versionen aus: In der letzten Stunde bleibt eine pro Minute, später eine pro Stunde, Tag und Woche, auf Wunsch kombiniert mit festen Altersgrenzen. Ein Probelauf zeigt vorab, was gelöscht würde und wie viel Speicher frei wird."
teaser: "Alle Versionen behalten, ohne dass der Speicher volläuft: OpenCloud 9.3.0 dünnt alte Versionen nach Regeln aus. Ein Probelauf zeigt vorher, was wegfällt."
themen: [OpenCloud, Tech, Souveränität]
image: images/posts/versionen-aufraeumen.svg
slug: versionen-aufraeumen
aliases: [/2026/11/versionen-aufraeumen/]
---

Solange jede Person ihre eigene Fassung eines Dokuments auf dem eigenen Rechner pflegte und Änderungen per Mail-Anhang verschickte, war das Risiko eines Fehlers über viele Kopien verteilt: Wer versehentlich einen Absatz löschte, beschädigte nur die eigene Datei, während irgendwo eine ältere Fassung existierte. Mit gemeinsamen Ablagen hat sich das umgekehrt. Ein Team arbeitet heute an einer einzigen Datei, die als Quelle der Wahrheit gilt. Weil sich alle auf sie verlassen, wiegt ein Fehler darin schwerer. Ein überschriebenes Tabellenblatt, eine versehentlich geleerte Präsentation oder eine falsche Formel in der Kalkulation trifft dann alle zugleich.

Eine solche Quelle muss deshalb belastbar sein, technisch ebenso wie im Erleben derer, die mit ihr arbeiten. Wer befürchtet, mit einer Änderung etwas kaputt zu machen, das sich nicht reparieren lässt, fasst ein gemeinsames Dokument im Zweifel nicht an, legt sich lieber eine private Kopie an und kehrt damit zu dem Zustand zurück, den gemeinsame Ablagen überwinden sollten. Dagegen helfen Versionen. Jedes Speichern hält den vorherigen Stand fest, sodass sich jeder Schritt zurücknehmen lässt, ob er vor einer Minute oder vor einem halben Jahr geschah. OpenCloud formuliert diesen Anspruch in seinem Produktverständnis knapp: Jede Änderung ist sichtbar und wiederherstellbar, kaputt machen kann man nichts.

## Speicherbedarf unbegrenzter Versionen

Diese Zeitmaschine hat bisher einen Preis gehabt, der mit jeder Stunde gemeinsamer Arbeit wuchs. OpenCloud hat Versionen nie gelöscht, weshalb eine Kalkulation, die ein Team ein Jahr lang an jedem Arbeitstag bearbeitet, mehr als 200-mal auf der Platte liegt, gesichert und repliziert. Den Stand von gestern Nachmittag braucht jemand vielleicht noch heute, den vom vergangenen März kaum jemand. Trotzdem kosteten beide gleich viel Speicher. Betreiber standen vor einer unbefriedigenden Wahl: den Haufen wachsen lassen oder die Versionierung abschalten und damit die Sicherheit aufgeben, die gemeinsames Arbeiten erst angstfrei macht. Der Wunsch nach einem dritten Weg steht seit August 2025 als Issue im Repository und hat dort 31 Reaktionen gesammelt.

Mit OpenCloud 9.3.0 lässt sich die Zeitmaschine behalten, ohne dass sie überläuft. Der Ansatz folgt der Beobachtung, dass der Wert einer Version mit ihrem Alter abnimmt, aber nicht verschwindet. Wer einen Fehler vom Vormittag zurücknehmen will, braucht eine dichte Folge von Ständen; wer zum Zustand vor einem Monat zurückkehren möchte, kommt mit einem Stand pro Tag aus, während jemand, der eine Fassung aus dem vergangenen Jahr sucht, mit einem Stand pro Woche das findet, was er meint. Die Strategie `auto` bildet diese abnehmende Dichte nach: In der letzten Minute behält sie eine Version pro 10 Sekunden, in der letzten Stunde eine pro Minute, am letzten Tag eine pro Stunde, in den letzten 30 Tagen eine pro Tag und darüber hinaus eine pro Woche. Erhalten bleibt jeweils die älteste Version eines Zeitfensters, weil sie den Inhalt trägt, den die Datei zu dessen Beginn hatte.

Wo Betreiber feste Grenzen brauchen, lässt sich `auto` mit ihnen verbinden. Die Strategie `7d, auto, 90d` lässt alles aus der letzten Woche unangetastet, dünnt bis zu 90 Tagen aus und löscht, was älter ist; `10` behält die 10 neuesten Versionen, `30d` alles aus 30 Tagen. Gesetzt wird sie in `STORAGE_USERS_REVISIONS_CLEANUP_STRATEGY`, standardmäßig ist die Funktion ausgeschaltet.

## Ausdünnen mit festen Ausnahmen

Damit das Aufräumen keine Fassung kostet, die noch gebraucht wird, gelten feste Ausnahmen. Der aktuelle Inhalt einer Datei bleibt immer unberührt, Dateien mit einem Upload in Verarbeitung überspringt die Bereinigung. Nach einer Wiederherstellung bleibt die Version des ersetzten Inhalts erhalten, bis sich die Datei erneut ändert, selbst wenn eine Altersgrenze sie sonst erfassen würde. Wer versehentlich die falsche Fassung zurückgeholt hat, kann auch diesen Schritt zurücknehmen.

Für Betreiber, die eine Strategie nicht blind einschalten wollen, gibt es einen Probelauf. Das Werkzeug, mit dem sich der vorhandene Bestand nachträglich aufräumen lässt, zeigt mit `--dry-run --verbose` für jede Version, ob sie bliebe oder ginge und aus welchem Grund, wobei es am Ende ausweist, wie viel Speicher frei würde:

```bash
opencloud storage-users revisions cleanup --all --strategy "7d, auto, 90d" --dry-run --verbose
```

Der Probelauf ändert nichts auf der Platte, sodass sich mehrere Strategien nacheinander gegen die echten Daten vergleichen lassen, bis eingesparter Speicher und verbleibende Historie zueinander passen. Ist die Wahl getroffen, wendet der Server die Strategie auf jede Datei an, sobald sie eine neue Version bekommt, wobei Hintergrund-Worker die Arbeit übernehmen, damit kein Upload wartet. Dateien, die niemand mehr ändert, erreicht derselbe Befehl ohne `--dry-run`, einmal über den ganzen Bestand und danach als nächtlicher Job. Dafür muss der Metadaten-Cache zwischen den Prozessen geteilt sein, etwa mit `STORAGE_USERS_FILEMETADATA_CACHE_STORE=nats-js-kv`, sonst erfährt der laufende Server nichts von den gelöschten Versionen und der Befehl bricht ab.

Mit der Funktion ändert sich auch, wie OpenCloud das Alter einer Version bestimmt. Bisher galt das Änderungsdatum des Inhalts, weshalb ein im August gespeichertes und im Dezember bearbeitetes Dokument eine Version hinterließ, die sofort als 4 Monate alt galt. Jetzt zählt der Zeitpunkt, an dem die Version entstanden ist. Eine Grenze von 30 Tagen bedeutet damit, was jeder darunter verstehen würde: 30 Tage nach der Änderung lässt sie sich noch zurückholen.

Als Nächstes werden sich persönliche und Projekt-Spaces getrennt behandeln lassen, der entsprechende Pull Request ist im Review. Ein Team-Space, in dem viele Menschen an denselben Dateien arbeiten, kann dann eine längere Erinnerung bekommen als die private Ablage.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/261b9b475c4e896eb94bbe6d76e25b4f6ff701ee/SCOPE.md), GitHub
- [🧹 Clean-Up File Versions](https://github.com/opencloud-eu/opencloud/issues/1419), GitHub
- [feat: clean up old revisions according to a cleanup strategy](https://github.com/opencloud-eu/opencloud/pull/3778), GitHub
- [storage-users README: Clean Up Old Revisions](https://github.com/opencloud-eu/opencloud/blob/main/services/storage-users/README.md#clean-up-old-revisions), GitHub
- [feat: a revision cleanup strategy per type of space](https://github.com/opencloud-eu/opencloud/pull/4111), GitHub
