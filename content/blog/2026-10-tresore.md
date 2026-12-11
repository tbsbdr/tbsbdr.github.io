---
draft: true # temporär ausgeblendet
date: 2026-10-07
title: "E2EE Vaults in OpenCloud mit rclone crypt nach Exit-first-Paradigma"
kicker: "OpenCloud Feature Drop · Tresore"
description: "Wer Dateien auf einem Server ablegt, gibt ihren Inhalt auch dem Betreiber, der Administratorin und jedem, der an die Backups kommt. Seit OpenCloud 7.5.0 lassen sich Ordner und ganze Spaces als Tresor anlegen, deren Inhalte und Dateinamen der Browser verschlüsselt, bevor sie hochgeladen werden. Das Format ist rclone crypt, ein offener Standard, mit dem sich ein Tresor auch ohne OpenCloud öffnen und als Laufwerk einbinden lässt. Der Preis: Der Server kann mit den Dateien nichts mehr anfangen, Vorschaubilder, Suche und Collabora fallen weg. Wer die Passphrase verliert, verliert die Dateien."
teaser: "Dateien, die nicht einmal der Admin lesen kann: Tresore in OpenCloud verschlüsseln im Browser mit rclone crypt. Was das kostet und wer es braucht."
themen: [OpenCloud, Souveränität, Tech]
image: images/posts/tresore.svg
slug: tresore
aliases: [/2026/10/tresore/, /2026/08/tresore/]
---

Eine selbst betriebene Cloud löst ein Problem, aber nicht jedes. Wer OpenCloud im eigenen Haus betreibt, weiß, wo die Daten liegen und wer die Server wartet. Für die Menschen, die die Cloud nutzen, ändert das wenig: Sie müssen weiterhin darauf vertrauen, dass niemand mit Zugriff auf den Server, den Speicher oder die Backups ihre Dateien öffnet. Für die meisten Dokumente ist dieses Vertrauen angemessen. Bei Recherchematerial und Quellen, Gesundheitsdaten, Personalakten oder Mandantenunterlagen reicht es oft nicht. Wer sie trotzdem in der Cloud ablegen wollte, musste sie bisher in ein verschlüsseltes Archiv packen, das man vor jeder Änderung herunterlädt, entpackt und wieder hochlädt.

## E2EE im Browser

OpenCloud 7.5.0 bringt dafür Tresore. Ein Tresor ist ein Ordner oder ein ganzer Space, in dem alle Dateien verschlüsselt liegen. Angelegt wird er über „New“ und „Folder“: Im Dialog gibt es den Schalter „End-to-end encrypt this folder“, danach setzt man eine Passphrase. Der Ordner bekommt die Endung `.vault` und in der Dateiliste ein Schloss. Für Spaces gibt es denselben Schalter beim Anlegen.

{{< klickstrecke "Einen Ordner als Tresor anlegen" >}}

{{< schritt src="/images/posts/tresore/anlegen-1-neu-menue.png" alt="Geöffnetes Menü „New“ mit Folder, Files Upload, Folder Upload, Note, Markdown file und Shortcut." >}}„New“ und dann „Folder“ wählen.{{< /schritt >}}

{{< schritt src="/images/posts/tresore/anlegen-2-dialog.png" alt="Dialog „Create a new folder“ mit dem Namen Personnel-Files.vault und dem eingeschalteten Schalter „End-to-end encrypt this folder“, darunter der Hinweis, dass die Dateien ohne Passwort verloren sind." >}}Den Schalter „End-to-end encrypt this folder“ einschalten. Der Name bekommt die Endung `.vault`.{{< /schritt >}}

{{< schritt src="/images/posts/tresore/anlegen-3-passwort.png" alt="Zweiter Schritt des Dialogs: „Personnel-Files.vault is end-to-end encrypted“, Hinweis auf den Passwortmanager und ein ausgefülltes Feld „Password“." >}}Das Passwort setzen. Der Dialog weist darauf hin, dass OpenCloud es nicht wiederherstellen kann, und empfiehlt einen Passwortmanager.{{< /schritt >}}

{{< schritt src="/images/posts/tresore/anlegen-4-liste.png" alt="Dateiliste: Personnel-Files.vault mit einem Schloss im Ordnersymbol, darunter der normale Ordner Vacation 2025." >}}In der Dateiliste trägt der Tresor ein Schloss (OpenCloud 7.5.0).{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/tresore/space-dialog.png" width="530" alt="Dialog „Create a new space“ mit dem Namen HR Confidential und dem eingeschalteten Schalter „End-to-end encrypt this space“." caption="Beim Anlegen eines Spaces heißt der Schalter „End-to-end encrypt this space“ (OpenCloud 7.5.0)." >}}

Die Verschlüsselung passiert im Browser. Aus der Passphrase leitet der Browser per scrypt einen Schlüssel ab, verschlüsselt damit Inhalt und Dateinamen und lädt erst dann hoch. Auf dem Server liegen nur Blöcke, die mit XSalsa20 und Poly1305 verschlüsselt sind, unter Namen, die nichts verraten, auch die Namen von Unterordnern sind verschlüsselt. Die Passphrase wird nirgends gespeichert, weder auf dem Server noch im Browser. Den abgeleiteten Schlüssel hält die Weboberfläche nur im Arbeitsspeicher, nach einem Neuladen der Seite fragt sie die Passphrase erneut ab. Um eine falsche Passphrase zu erkennen, ohne sie zu kennen, legt OpenCloud beim Anlegen eine zufällige ID, verschlüsselt mit dem Schlüssel des Tresors, als Eigenschaft am Tresor ab. Lässt sie sich entschlüsseln, stimmt die Passphrase.

{{< figure src="/images/posts/tresore/web-klartext.png" width="490" alt="Weboberfläche im Tresor Personnel-Files.vault mit lesbaren Dateinamen wie Employment-contract-template.docx, Onboarding.md, Salary-list-2026.xlsx und 3 Fotos." caption="In der Weboberfläche: der entsperrte Tresor mit lesbaren Namen." >}}

{{< figure src="/images/posts/tresore/server-verschluesselt.png" width="570" alt="Terminal mit ls -1 Personnel-Files.vault: 6 Einträge mit zufällig wirkenden Namen wie 6n1if3gphohtg31cmsme7b6if4." caption="Derselbe Ordner im Speicher des Servers: 6 Dateien, keiner der Namen verrät etwas (OpenCloud 7.5.0, Testdaten)." >}}

{{< figure src="/images/posts/tresore/entsperren.png" width="500" alt="Seite „Unlock folder“ für Personnel-Files.vault mit dem Hinweis, dass der Ordner Ende-zu-Ende-verschlüsselt ist, einem Feld „Password“ und den Knöpfen „Cancel“ und „Unlock“." caption="Nach dem Neuladen fragt die Weboberfläche das Passwort erneut ab." >}}

{{< figure src="/images/posts/tresore/entsperren-falsches-passwort.png" width="500" alt="Dieselbe Seite mit der Fehlermeldung „Incorrect password.“ unter dem Passwortfeld." caption="Ein falsches Passwort erkennt sie sofort: „Incorrect password.“ (OpenCloud 7.5.0)." >}}

Daraus folgt die wichtigste Einschränkung: Es gibt keine Wiederherstellung, auch Admins kommen nicht an den Inhalt. Wer die Passphrase verliert, behält die verschlüsselten Dateien auf dem Server, kann sie aber nie wieder lesen. OpenCloud weist beim Anlegen darauf hin und empfiehlt einen Passwortmanager. In 8.1.0 akzeptiert der Dialog jede nicht leere Passphrase, wie stark sie ist, liegt also bei den Nutzenden.

Einen Tresor teilt man wie einen Ordner mit anderen Personen in OpenCloud. Die Passphrase muss man ihnen auf einem anderen Weg mitteilen, OpenCloud überträgt sie nicht. Einzelne Dateien aus einem Tresor lassen sich nicht teilen, öffentliche Links gibt es weder für den Tresor noch für seinen Inhalt.

{{< figure src="/images/posts/tresore/teilen-panel.png" width="350" alt="Freigabe-Panel von Personnel-Files.vault: oben „Share with people“ mit Suchfeld, darunter „Public links“ mit „This folder has no public link.“ und „You do not have permission to create public links.“" caption="Teilen mit Personen geht, öffentliche Links lassen sich für einen Tresor nicht anlegen (OpenCloud 7.5.0)." >}}

## Kompatibel mit rclone crypt

Für die Tresore nutzt OpenCloud das Format von rclone crypt. rclone ist ein freies Kommandozeilenwerkzeug, das seit Jahren Daten zwischen Cloud-Speichern kopiert, synchronisiert und einbindet. Ein Tresor aus OpenCloud ist für rclone ein ganz normales Crypt-Verzeichnis mit Standardeinstellungen: `filename_encryption = standard`, `directory_name_encryption = true` und ohne zweites Passwort (`password2`).

Damit bleiben die Daten auch ohne OpenCloud lesbar. Wer den verschlüsselten Ordner aus einem Backup zurückholt oder einen Server aufgibt, öffnet ihn mit rclone und der Passphrase. Und es geht auch im laufenden Betrieb: Mit einer WebDAV-Remote auf den `.vault`-Ordner, angemeldet per App-Token, und einer Crypt-Remote darüber lässt sich der Tresor mit `rclone mount` als Laufwerk einbinden, unter macOS mit `rclone nfsmount`. Man arbeitet dann mit den gewohnten Programmen, rclone verschlüsselt auf dem eigenen Rechner und lädt hoch. Was über das Laufwerk entsteht, öffnet die Weboberfläche und umgekehrt. Über dieselbe Crypt-Remote kann man mit `rclone sync` oder `rclone copy` auch einen vorhandenen Bestand verschlüsselt in einen Tresor übertragen. Die OpenCloud-Dokumentation beschreibt die Einrichtung für Linux, macOS und Windows.

Der Desktop-Client und die mobilen Apps von OpenCloud können mit Tresoren nichts anfangen. Sie zeigen verschlüsselte Dateien verschlüsselt an und was man über sie in einen Tresor legt, landet unverschlüsselt dort. Laut Dokumentation sollen sie für Tresore nicht verwendet werden.

## Keine Suche, keine Thumbnails

Wenn der Server die Dateien nicht lesen kann, fällt alles weg, was der Server für die Nutzenden erledigt. Vorschaubilder in der Dateiliste fehlen, Bilder öffnet die Vorschau-App trotzdem, weil der Browser sie dafür selbst entschlüsselt. Die Suche findet nichts in einem Tresor. Office-Dokumente lassen sich nicht in Collabora öffnen und seit 8.0.0 ist auch das gemeinsame Schreiben im Editor in Tresoren abgeschaltet. Direkt im Tresor anlegen lassen sich nur Dateien für den eingebauten Editor wie Markdown, alles andere kommt per Upload hinein. Verschieben, Kopieren und Einfügen in einen Tresor hinein oder aus ihm heraus ist gesperrt, ebenso Favoriten und das Herunterladen von Teilen eines Tresors als Archiv. Bild, Beschreibung und README lassen sich für verschlüsselte Spaces nicht setzen.

{{< figure src="/images/posts/tresore/kacheln-normal.png" width="490" alt="Kachelansicht des normalen Ordners Vacation 2025 mit Vorschaubildern der Fotos." caption="Normaler Ordner: Die Kacheln zeigen Vorschaubilder." >}}

{{< figure src="/images/posts/tresore/kacheln-tresor.png" width="490" alt="Kachelansicht im Tresor: Employment-contract-template.docx, Onboarding.md, Salary-list-2026.xlsx und Vacation-011.jpg nur mit allgemeinen Dateisymbolen und Schloss." caption="Im Tresor: nur allgemeine Symbole, auch bei Fotos (OpenCloud 7.5.0)." >}}

Eine weitere Grenze ist technischer Natur. In 8.1.0 liest der Browser jede Datei vollständig in den Arbeitsspeicher, bevor er sie ver- oder entschlüsselt. Das rclone-Format ist in Blöcke von 64 KiB geteilt und erlaubt eine Verarbeitung Stück für Stück, die Weboberfläche nutzt das noch nicht. Für Dokumente spielt das keine Rolle, bei Videodateien mit mehreren Gigabyte schon.

Die Fixes nach 7.5.0 betreffen vor allem den Alltag: Ein deaktivierter Space wird in 8.1.0 automatisch gesperrt, die eigenen Aktionen zum Entsperren sind entfallen, weil man einen Tresor einfach durch Öffnen entsperrt, und der Brotkrumenpfad zeigt das Schloss in jedem Unterordner.

## Admins: standardmäßig aktiv

Die Tresore stecken in der Web-App `rclone-crypt`. Erste Teile waren schon in 7.3.0 enthalten, in die Standardliste der Apps kam sie mit 7.5.0. Seitdem steht der Schalter für verschlüsselte Ordner allen zur Verfügung, die Ordner anlegen dürfen. Abschalten lässt sich das für die ganze Instanz, indem man die Liste der Kern-Apps in `WEB_UI_CORE_APPS` ohne `rclone-crypt` setzt, etwa `files,search,text-editor,pdf-viewer,external,admin-settings,epub-reader,preview,app-store`. Die Variable ersetzt die ganze Liste, alle anderen Apps müssen also mit hinein. Damit verschwindet die Funktion in der Weboberfläche. Wer per WebDAV und rclone selbst verschlüsselte Dateien hochlädt, wird dadurch nicht aufgehalten.

Für den Betrieb hat das eine Folge, die man kennen sollte: Ein Virenscanner auf dem Server, etwa ClamAV, sieht in einem Tresor nur verschlüsselte Daten und kann darin nichts finden. Eine Steuerung pro Space oder pro Person gibt es bisher nicht. Ein offenes Issue (opencloud#4099) wünscht sich, dass die Tresore standardmäßig aus sind und Admins sie gezielt für einzelne Spaces oder Personen freigeben können.

## Quellen

- [Release Notes OpenCloud 7.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.5.0), GitHub
- [Release Notes OpenCloud 8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub
- [Release Notes OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub
- [feat: rclone-crypt folder vault](https://github.com/opencloud-eu/web/pull/2639), GitHub
- [feat(vault): use integrity id as passphrase verifier](https://github.com/opencloud-eu/web/pull/3018), GitHub
- [feat: rework vault setup process](https://github.com/opencloud-eu/web/pull/3031), GitHub
- [feat: e2ee vault spaces](https://github.com/opencloud-eu/web/pull/3115), GitHub
- [feat(web): add rclone-crypt to default apps](https://github.com/opencloud-eu/opencloud/pull/3313), GitHub
- [Disable collaboration for vault files](https://github.com/opencloud-eu/web/pull/3234), GitHub
- [Lock an encrypted space when it gets disabled](https://github.com/opencloud-eu/web/pull/3408), GitHub
- [Granular Admin Control and „Default Off“ for E2EE](https://github.com/opencloud-eu/opencloud/issues/4099), GitHub
- [End-to-End Encrypted Folders](https://docs.opencloud.eu/docs/user/files-and-folders/encryption/e2ee-folders), OpenCloud Docs
- [Access End-to-End Encrypted Folders with rclone](https://docs.opencloud.eu/docs/user/files-and-folders/encryption/e2ee-folders-rclone), OpenCloud Docs
- [rclone crypt](https://rclone.org/crypt/), rclone.org
