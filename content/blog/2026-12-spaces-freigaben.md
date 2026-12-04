---
date: 2026-12-05T00:00:00+01:00
title: "Spaces - der Standard für Cloud Files"
kicker: "OpenCloud · Spaces"
description: "Viele Teams arbeiten in einem Ordner, den eine Person aus ihrem eigenen Bereich freigegeben hat. Das geht gut, bis diese Person das Unternehmen verlässt: Wird ihr Konto gelöscht, verschwinden in OpenCloud ihre Dateien und mit ihnen alle Freigaben. Project Spaces gehören dagegen der Organisation, haben eigene Mitglieder und eine eigene Quota. Google Shared Drives und SharePoint folgen demselben Prinzip."
themen: [OpenCloud, Org, UX]
image: images/posts/spaces-freigaben.svg
slug: spaces-freigaben
---

Ein Projektordner beginnt oft klein. Anna legt in ihrem persönlichen Bereich einen Ordner „Angebote“ an und gibt ihn für zwei Kollegen frei. Ein Jahr später arbeiten acht Personen darin, Vorlagen und Preislisten liegen dort, und der Vertrieb verlinkt den Ordner in seinem Wiki. Dann wechselt Anna das Unternehmen, die IT löscht ihr Konto, und der Ordner ist für alle weg.

Das folgt aus dem Modell: Eine Freigabe lässt Dateien dort, wo sie liegen, im Bereich der Person, die freigibt. Sie gehören dieser Person, sie zählen gegen ihre Quota, und sie teilen ihr Schicksal. OpenCloud bietet für gemeinsame Arbeit deshalb einen zweiten Ort: Project Spaces, die keiner Person gehören.

## Freigabe und Space im Vergleich

Jede Person hat in OpenCloud einen persönlichen Bereich, in der Navigation „Personal“. Von dort aus lassen sich Dateien und Ordner mit einzelnen Personen oder Gruppen teilen, mit den Rollen „Can view“, „Can upload“ und „Can edit“, auf Wunsch mit Ablaufdatum. Wer etwas erhält, findet es unter „Shares“ im Reiter „Shared with me“. Weitergeben kann er es nicht, OpenCloud kennt keine Weiterfreigabe.

{{< figure src="/images/posts/spaces-freigaben/freigabe-dialog.png" width="552" alt="Seitenleiste von „Q3 report“ mit „Share with people“ und der Liste „Shared with“: Dennis Ritchie mit „Can view“ und dem Tooltip „Expires in 26 days (Dec 31, 2026, 11:59 PM)“, Mary Kenneth Keller mit „Can edit“." caption="Ein Ordner aus dem persönlichen Bereich, freigegeben an zwei Personen, eine davon mit Ablaufdatum (OpenCloud 9.2.0, Demodaten)." >}}

{{< figure src="/images/posts/spaces-freigaben/geteilt-mit-mir.png" width="1044" alt="Reiter „Shared with me“ in der Listenansicht mit den Ordnern „Contracts“ und „Q3 report“; der Tooltip am Avatar in der Spalte „Shared by“ zeigt „Alan Turing“." caption="Bei den Empfängern landet die Freigabe unter „Shares“ › „Shared with me“, die Person dahinter steht unter „Shared by“." >}}

Ein Project Space ist ein eigener Speicherbereich neben den persönlichen, in der Navigation unter „Spaces“. Er hat Mitglieder statt Empfänger, mit drei Rollen: „Can view“ zum Lesen, „Can edit“ zum Bearbeiten und Löschen einschließlich Versionen und Papierkorb, „Can manage“ zusätzlich zum Verwalten der Mitglieder. Ein Space hat einen Namen, ein Bild, eine Beschreibung, eine eigene Quota und einen eigenen Papierkorb. Technisch hat er keinen menschlichen Eigentümer: Wer ihn anlegt, wird Mitglied mit „Can manage“, Eigentümer ist der Space selbst. Die Dokumentation fasst das so zusammen: Spaces gehören der Organisation, nicht einzelnen Personen.

{{< figure src="/images/posts/spaces-freigaben/spaces-uebersicht.png" width="1033" alt="Seite „Spaces“ mit drei Kacheln „Board“, „Marketing“ und „Project Atlas“, zwei davon mit Bild, alle mit Beschreibung." caption="Die Seite „Spaces“ zeigt alle Spaces, in denen man Mitglied ist. Unter „Shared with me“ tauchen sie nicht auf (OpenCloud 9.2.0, Demodaten)." >}}

{{< figure src="/images/posts/spaces-freigaben/space-mitglieder.png" width="538" alt="Seitenleiste von „Project Atlas“ mit „Add members“ und der Liste „Members“: Admin und Alan Turing mit „Can manage“, die Gruppe „Atlas team“ und Mary Kenneth Keller mit „Can edit“, Dennis Ritchie mit „Can view“." caption="Mitglieder eines Space mit ihren Rollen, darunter eine ganze Gruppe." >}}

## Shared Drives, SharePoint, Team-Ordner

Die Trennung ist keine Eigenheit von OpenCloud. Google Workspace unterscheidet „My Drive“ und „Shared drives“ und begründet es ähnlich: Dateien in einer geteilten Ablage gehören der Organisation, nicht einer Person, und sie bleiben erhalten, wenn jemand geht. Für die eigene Ablage gilt das Gegenteil. Löscht ein Admin ein Konto, gehen die Dateien verloren, die vorher niemand auf eine andere Person übertragen hat; 20 Tage lang lässt sich das Konto noch wiederherstellen. Google rät, jeder geteilten Ablage einen klaren Zweck zu geben und abgeschlossene Projekte mit Leserechten zu archivieren.

Microsoft zieht dieselbe Linie zwischen OneDrive und SharePoint. Persönliche Arbeitsdateien gehören nach OneDrive, Dateien für mehrere Personen in eine SharePoint-Site, auf die alle Mitglieder Zugriff haben. Auch Teams folgt dem: Dateien in einem Kanal landen in SharePoint, Dateien aus einem Chat im OneDrive der Person, die sie geschickt hat. Wird ein Konto gelöscht, erhält standardmäßig die Führungskraft Zugriff auf das OneDrive, nach 30 Tagen wird es gelöscht und ist für alle, mit denen etwas geteilt war, nicht mehr erreichbar.

Dropbox kennt Team-Ordner neben den privaten Ordnern und erlaubt Admins, die Dateien gelöschter Mitglieder genau einmal zu übertragen. Box verweigert das Löschen eines Kontos, solange es noch Inhalte besitzt, und empfiehlt, diese vorher an ein Admin- oder Dienstkonto zu übergeben. Nextcloud nennt das Gegenstück Team-Ordner, die ein Admin anlegt und Gruppen zuweist.

Hinter allen steht dieselbe Regel aus dem Informationsmanagement. Die NIST-Kontrolle PS-4 verlangt, dass eine Organisation nach dem Ausscheiden einer Person den Zugriff auf deren Informationen behält. Die kanadische Regierung schreibt ihren Beschäftigten, geschäftlich relevante Informationen vor dem Weggang in eine gemeinsame Ablage zu verschieben, weil sie sonst verloren gehen können.

## Konto gelöscht, Freigaben weg

In OpenCloud ist der Unterschied besonders deutlich, weil es keine Übertragung gibt. Löscht ein Admin ein Konto, löscht OpenCloud in der Standardkonfiguration auch den persönlichen Bereich sofort und endgültig, ohne Umweg über einen Papierkorb. Mit ihm verschwinden alle Freigaben, die aus diesem Bereich erstellt wurden. Im Test mit OpenCloud 9.2.0 war der freigegebene Ordner nach dem Löschen sofort aus „Shared with me“ verschwunden, gespeicherte Links auf Dateien führten zu „Resource not found“, und auch der öffentliche Link lief ins Leere. Eine Funktion, um Dateien vorher einer anderen Person zu übergeben, gibt es weder in der Weboberfläche noch auf der Kommandozeile. Wer das vermeiden will, kann Konten erst deaktivieren statt löschen, dann bleiben Bereich und Freigaben bestehen, oder mit `GRAPH_USER_SOFT_DELETE_RETENTION_TIME` ein verzögertes Löschen einschalten. Die Dateien muss trotzdem jemand von Hand in einen Space kopieren.

{{< figure src="/images/posts/spaces-freigaben/benutzer-loeschen.png" width="504" alt="Dialog „Delete user “Anna Example”?“ mit der Frage „Are you sure you want to delete this user?“ und den Schaltflächen „Cancel“ und „Delete“." caption="Der Dialog zum Löschen eines Kontos erwähnt weder den persönlichen Bereich noch die Freigaben (OpenCloud 9.2.0, Demodaten)." >}}

{{< figure src="/images/posts/spaces-freigaben/link-nach-loeschen.png" width="416" alt="Meldung „An error occurred while loading the public link“ mit dem Text „The resource could not be located, it may not exist anymore.“" caption="Der öffentliche Link auf einen Ordner der gelöschten Person, direkt nach dem Löschen." >}}

Ein Project Space überlebt dagegen jeden Personalwechsel, weil er niemandem gehört. Damit er handlungsfähig bleibt, lässt OpenCloud das letzte Mitglied mit „Can manage“ nicht entfernen und auch nicht herabstufen. Sinnvoll sind trotzdem zwei Personen mit dieser Rolle oder eine Gruppe, damit nicht ein gelöschtes Konto die einzige verwaltende Stelle ist.

Auch die Quota spricht für Spaces. Ein freigegebener Ordner zählt gegen den Speicher der Person, die ihn freigibt, und wächst mit jeder Datei, die das Team hineinlegt. Ein Space hat seine eigene Quota, die ein Admin oder Space Admin festlegt. Neue Spaces bekommen standardmäßig 1 GB, einstellbar über `OC_SPACES_DEFAULT_QUOTA`.

## Faustregeln

Ein Space passt, wenn die Dateien einem Team, einem Projekt oder einer Abteilung gehören und den Wechsel einer Person überstehen sollen. Mitglieder kommen und gehen, ohne dass jemand Freigaben neu setzen muss, besonders wenn ganze Gruppen Mitglied sind. Desktop-Clients synchronisieren Spaces als eigene Ordner, die Apps für Android und iOS zeigen sie in einem eigenen Bereich.

Eine Freigabe passt, wenn eine Person etwas Eigenes für eine Weile zeigt: einen Entwurf zum Gegenlesen, eine Präsentation für eine Kollegin, einen Ordner mit Unterlagen für ein Gespräch, gern mit Ablaufdatum. Bleibt aus der Freigabe eine dauerhafte Zusammenarbeit, gehört sie in einen Space.

| | Persönliche Freigabe | Project Space |
|---|---|---|
| Gehört | der Person, die freigibt | der Organisation |
| Zugriff | einzelne Empfänger, Gruppen | Mitglieder, Gruppen |
| Rollen | Can view, Can upload, Can edit | Can view, Can edit, Can manage |
| Quota | die der freigebenden Person | eigene Quota pro Space |
| Konto gelöscht | Dateien und Freigaben weg | Space bleibt |
| Papierkorb | der freigebenden Person | eigener pro Space |
| Gedacht für | Einzelnes zeigen, kurzzeitig | Teams, Projekte, Abteilungen |

## Aus einem Ordner einen Space machen

Wer einen gewachsenen Ordner umziehen will, markiert ihn im persönlichen Bereich und wählt im Kontextmenü „Create Space from selection“. Seit OpenCloud 9.2.0 schlägt der Dialog einen Namen vor und warnt, wenn die Auswahl größer ist als die Standard-Quota neuer Spaces. Die Dateien werden kopiert, nicht verschoben; Freigaben, Versionen und Tags übernimmt der Space nicht. Danach fügt man die bisherigen Empfänger als Mitglieder hinzu und löscht den alten Ordner.

{{< klickstrecke "Einen Space aus einer Auswahl erstellen" >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-1.png" alt="Ordner „Launch“ mit drei ausgewählten Dateien „Brochure_Draft.txt“, „Event_Plan.txt“ und „Press_Release.txt“." >}}Dateien oder Ordner im persönlichen Bereich auswählen.{{< /schritt >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-2.png" alt="Kontextmenü mit „Download“, „Delete“, „Copy to“, „Move to“, „Create Space from selection“ (rot markiert), „Add to favorites“ und „Details“." >}}Im Kontextmenü „Create Space from selection“ wählen.{{< /schritt >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-3.png" alt="Dialog „Create Space from selection“ mit dem Hinweis, dass die markierten Elemente kopiert werden, und dem Feld „Space name“, in dem „New space (1)“ markiert vorausgefüllt ist." >}}Den vorgeschlagenen Namen übernehmen oder ändern. Die Dateien werden kopiert (9.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

## Für Admins: Space Admins statt Ticket

Normale Nutzer können in der Standardkonfiguration keine Spaces anlegen. Die Berechtigung „Create Space“ haben nur die Rollen Admin und Space Admin uneingeschränkt; die Rolle User besitzt sie nur in einer Form, die für das Anlegen nicht reicht. Das hat Folgen für die Praxis: Wo niemand Spaces anlegt, bleibt den Teams nur die persönliche Freigabe. Organisationen, die Spaces wollen, brauchen also einen Weg dorthin, etwa Space Admins in den Fachbereichen oder ein kurzes Ticket an die IT.

{{< figure src="/images/posts/spaces-freigaben/space-anlegen-optionen.png" width="784" alt="Dialog „Create a new space“ mit aufgeklappten „Options“: Bereich „Customize“ mit „Image“, „Subtitle“ und „Description“, Bereich „Advanced“ mit „Quota“ (1 GB (Default)) und „Members“." caption="Wer Spaces anlegen darf, legt Quota und Mitglieder schon im Dialog fest (OpenCloud 9.2.0)." >}}

Auch sonst sind die Rechte verteilt. Mitglieder mit „Can manage“ verwalten Mitglieder, Namen, Bild und Beschreibung und können einen Space deaktivieren. Löschen und die Quota ändern dürfen nur Admins und Space Admins. Ein Space Admin sieht alle Spaces in der Verwaltung, ihren Inhalt aber nur, wenn er selbst Mitglied ist.

{{< figure src="/images/posts/spaces-freigaben/admin-spaces.png" width="1213" alt="Verwaltung „Spaces“ als Tabelle mit den Spalten „Manager“, „Members“, „Total quota“, „Used quota“, „Remaining quota“ und „Status“." caption="In der Verwaltung sieht man für jeden Space die Verantwortlichen, die Zahl der Mitglieder und die Quota." >}}

## Grenzen

Spaces lassen sich nicht verschachteln, jeder steht für sich. Einzelne Unterordner eines Space können Mitglieder mit „Can manage“ an weitere Personen freigeben, Mitglieder mit „Can edit“ nicht. Einen ganzen persönlichen Bereich kann man nicht freigeben, nur Ordner und Dateien darin. Beim Duplizieren eines Space werden Dateien, Beschreibung und Quota übernommen, die Mitglieder nicht. Und für das Ausscheiden einer Person fehlt bisher eine Übergabe ihrer Dateien an andere, wie Google, Dropbox und Box sie anbieten. Bis dahin hilft nur, gemeinsame Arbeit von Anfang an in Spaces zu legen.

## Quellen

- [Why Spaces?](https://docs.opencloud.eu/docs/user/spaces/why-spaces/), OpenCloud Docs, 2026-12-05
- [Space Roles](https://docs.opencloud.eu/docs/user/roles/space-roles/), OpenCloud Docs, 2026-12-05
- [Share Roles](https://docs.opencloud.eu/docs/user/roles/share-roles/), OpenCloud Docs, 2026-12-05
- [User Roles](https://docs.opencloud.eu/docs/user/roles/user-roles/), OpenCloud Docs, 2026-12-05
- [Space Quota](https://docs.opencloud.eu/docs/user/spaces/space-quota/), OpenCloud Docs, 2026-12-05
- [Graph-Dienst: Löschen von Benutzern (users.go, v9.2.0)](https://github.com/opencloud-eu/opencloud/blob/v9.2.0/services/graph/pkg/service/v0/users.go), GitHub, 2026-12-05
- [What are shared drives?](https://support.google.com/a/users/answer/7212025), Google Workspace Learning Center, 2026-12-05
- [Delete or remove a user from your organization](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization), Google Workspace Admin Help, 2026-12-05
- [Best practices and tips for shared drives](https://support.google.com/a/users/answer/13015138), Google Workspace Learning Center, 2026-12-05
- [Identify business requirements for SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/business-requirements), Microsoft Learn, 2026-12-05
- [OneDrive retention and deletion](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion), Microsoft Learn, 2026-12-05
- [File storage in Microsoft Teams](https://support.microsoft.com/en-us/teams/files/file-storage-in-microsoft-teams), Microsoft Support, 2026-12-05
- [Admins: How to delete a member from a Dropbox team](https://help.dropbox.com/account-access/delete-member), Dropbox Help, 2026-12-05
- [Deprovision Users](https://developer.box.com/guides/users/deprovision), Box Developer Docs, 2026-12-05
- [Team folders (groupfolders)](https://github.com/nextcloud/groupfolders), GitHub, 2026-12-05
- [Personnel Security, PS-4 Personnel Termination](https://fedramp.gov/2026/reference/controls/personnel-security/), FedRAMP, 2026-12-05
- [Employee Departure or Transfer](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/information-management/employee-departure-transfer.html), Government of Canada, 2026-12-05
