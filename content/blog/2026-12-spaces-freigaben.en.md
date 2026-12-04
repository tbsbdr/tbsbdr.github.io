---
date: 2026-12-05T00:00:00+01:00
title: "Spaces: the standard for cloud files"
kicker: "OpenCloud · Spaces"
description: "Many teams work in a folder that one person shared from their own personal space. That works fine until the person leaves the company: in OpenCloud, deleting their account deletes their files, and every share goes with them. Project spaces belong to the organization instead, with their own members and their own quota. Google shared drives and SharePoint follow the same principle."
themen: [OpenCloud, Org, UX]
image: images/posts/spaces-freigaben.svg
slug: spaces-vs-shares
---

A project folder often starts small. Anna creates a folder called “Offers” in her personal space and shares it with two colleagues. A year later, eight people work in it, templates and price lists live there, and the sales team links to the folder from its wiki. Then Anna moves to another company, IT deletes her account, and the folder is gone for everyone.

This follows from the model. A share leaves files where they are, in the space of the person sharing them. They belong to that person, count against that person's quota, and share that person's fate. That is why OpenCloud offers a second place for working together: project spaces, which don't belong to any one person.

## Shares and spaces compared

Every OpenCloud user has a personal space, labeled “Personal” in the navigation. From there, you can share files and folders with individual people or groups, using the roles “Can view”, “Can upload” and “Can edit”, optionally with an expiration date. Recipients find what they receive under “Shares” in the “Shared with me” tab. They can't pass it on, because OpenCloud has no re-sharing.

{{< figure src="/images/posts/spaces-freigaben/freigabe-dialog.png" width="552" alt="Sidebar of “Q3 report” with “Share with people” and the “Shared with” list: Dennis Ritchie with “Can view” and the tooltip “Expires in 26 days (Dec 31, 2026, 11:59 PM)”, Mary Kenneth Keller with “Can edit”." caption="A folder from the personal space, shared with two people, one of them with an expiration date (OpenCloud 9.2.0, demo data)." >}}

{{< figure src="/images/posts/spaces-freigaben/geteilt-mit-mir.png" width="1044" alt="The “Shared with me” tab in list view with the folders “Contracts” and “Q3 report”; the tooltip on the avatar in the “Shared by” column shows “Alan Turing”." caption="Recipients find the share under “Shares” › “Shared with me”, with the person behind it listed under “Shared by”." >}}

A project space is a separate storage area alongside the personal ones, found under “Spaces” in the navigation. It has members instead of recipients, with three roles: “Can view” for reading, “Can edit” for editing and deleting, including versions and the trash bin, and “Can manage”, which adds managing members. A space has a name, an image, a description, its own quota and its own trash bin. Technically, it has no human owner: whoever creates it becomes a member with “Can manage”, and the space itself is the owner. The documentation sums it up this way: spaces belong to the organization, not to individual people.

{{< figure src="/images/posts/spaces-freigaben/spaces-uebersicht.png" width="1033" alt="The “Spaces” page with three tiles, “Board”, “Marketing” and “Project Atlas”, two of them with an image, all with a description." caption="The “Spaces” page shows every space you are a member of. They don't appear under “Shared with me” (OpenCloud 9.2.0, demo data)." >}}

{{< figure src="/images/posts/spaces-freigaben/space-mitglieder.png" width="538" alt="Sidebar of “Project Atlas” with “Add members” and the “Members” list: Admin and Alan Turing with “Can manage”, the group “Atlas team” and Mary Kenneth Keller with “Can edit”, Dennis Ritchie with “Can view”." caption="Members of a space with their roles, including an entire group." >}}

## Shared drives, SharePoint, team folders

The split isn't an OpenCloud quirk. Google Workspace distinguishes between “My Drive” and “Shared drives” and gives a similar reason: files in a shared drive belong to the organization, not to a person, and they stay when someone leaves. The opposite applies to My Drive. When an admin deletes an account, any files nobody transferred to another person beforehand are lost; the account can still be restored for 20 days. Google recommends giving each shared drive a clear purpose and archiving finished projects with read-only access.

Microsoft draws the same line between OneDrive and SharePoint. Personal working files go in OneDrive, files for several people go in a SharePoint site that all members can access. Teams follows suit: files in a channel end up in SharePoint, files from a chat in the OneDrive of the person who sent them. When an account is deleted, the manager gets access to the OneDrive by default. After 30 days, it is deleted and is no longer reachable for anyone it was shared with.

Dropbox has team folders alongside private folders and lets admins transfer a deleted member's files exactly once. Box refuses to delete an account as long as it still owns content and recommends handing that content over to an admin or service account first. Nextcloud's counterpart is team folders, which an admin creates and assigns to groups.

Behind all of them is the same rule from information management. NIST control PS-4 requires an organization to retain access to a person's information after that person leaves. The Government of Canada tells its employees to move business-relevant information to a shared repository before they leave, because otherwise it may be lost.

## Account deleted, shares gone

In OpenCloud, the difference is especially stark because there is no transfer. When an admin deletes an account, OpenCloud's default configuration also deletes the personal space immediately and permanently, without going through a trash bin. Every share created from that space disappears with it. In a test with OpenCloud 9.2.0, the shared folder vanished from “Shared with me” right after the deletion, saved links to files led to “Resource not found”, and the public link went nowhere as well. There is no function to hand files over to another person beforehand, neither in the web UI nor on the command line. To avoid this, you can deactivate accounts first instead of deleting them, which keeps the space and its shares intact, or enable delayed deletion with `GRAPH_USER_SOFT_DELETE_RETENTION_TIME`. Someone still has to copy the files into a space by hand.

{{< figure src="/images/posts/spaces-freigaben/benutzer-loeschen.png" width="504" alt="Dialog “Delete user ‘Anna Example’?” with the question “Are you sure you want to delete this user?” and the buttons “Cancel” and “Delete”." caption="The dialog for deleting an account mentions neither the personal space nor the shares (OpenCloud 9.2.0, demo data)." >}}

{{< figure src="/images/posts/spaces-freigaben/link-nach-loeschen.png" width="416" alt="Message “An error occurred while loading the public link” with the text “The resource could not be located, it may not exist anymore.”" caption="The public link to a folder of the deleted person, right after the deletion." >}}

A project space, on the other hand, survives any staff change because nobody owns it. To keep it manageable, OpenCloud won't let you remove or downgrade the last member with “Can manage”. It still makes sense to have two people with that role, or a group, so that a deleted account isn't the only one managing the space.

Quota is another argument for spaces. A shared folder counts against the storage of the person sharing it and grows with every file the team adds. A space has its own quota, set by an admin or space admin. New spaces get 1 GB by default, configurable via `OC_SPACES_DEFAULT_QUOTA`.

## Rules of thumb

A space fits when the files belong to a team, a project or a department and need to outlast any one person. Members come and go without anyone having to redo shares, especially when whole groups are members. Desktop clients sync spaces as separate folders, and the Android and iOS apps show them in a section of their own.

A share fits when one person shows something of their own for a while: a draft for proofreading, a presentation for a colleague, a folder of documents for a meeting, ideally with an expiration date. If the share turns into lasting collaboration, it belongs in a space.

| | Personal share | Project space |
|---|---|---|
| Owned by | the person sharing | the organization |
| Access | individual recipients, groups | members, groups |
| Roles | Can view, Can upload, Can edit | Can view, Can edit, Can manage |
| Quota | the sharing person's | own quota per space |
| Account deleted | files and shares gone | space remains |
| Trash bin | the sharing person's | own per space |
| Intended for | showing single items, short term | teams, projects, departments |

## From folder to space

To move a folder that has grown over time, select it in your personal space and choose “Create Space from selection” in the context menu. Since OpenCloud 9.2.0, the dialog suggests a name and warns you if the selection is larger than the default quota for new spaces. The files are copied, not moved; the space doesn't take over shares, versions or tags. Afterwards, add the previous recipients as members and delete the old folder.

{{< klickstrecke "Creating a space from a selection" >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-1.png" alt="Folder “Launch” with three selected files: “Brochure_Draft.txt”, “Event_Plan.txt” and “Press_Release.txt”." >}}Select files or folders in your personal space.{{< /schritt >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-2.png" alt="Context menu with “Download”, “Delete”, “Copy to”, “Move to”, “Create Space from selection” (highlighted in red), “Add to favorites” and “Details”." >}}Choose “Create Space from selection” in the context menu.{{< /schritt >}}

{{< schritt src="/images/posts/web-ui/space-auswahl-3.png" alt="Dialog “Create Space from selection” with a note that the selected items will be copied, and the “Space name” field, prefilled and highlighted with “New space (1)”." >}}Keep the suggested name or change it. The files are copied (9.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

## For admins: space admins instead of tickets

In the default configuration, regular users can't create spaces. Only the Admin and Space Admin roles have the “Create Space” permission without restriction; the User role has it only in a form that isn't enough for creating one. This matters in practice: where nobody creates spaces, teams are left with personal shares. Organizations that want spaces therefore need a path to them, such as space admins in the business units or a quick ticket to IT.

{{< figure src="/images/posts/spaces-freigaben/space-anlegen-optionen.png" width="784" alt="Dialog “Create a new space” with “Options” expanded: a “Customize” section with “Image”, “Subtitle” and “Description”, and an “Advanced” section with “Quota” (1 GB (Default)) and “Members”." caption="Anyone allowed to create spaces sets quota and members right in the dialog (OpenCloud 9.2.0)." >}}

Other rights are split up as well. Members with “Can manage” handle members, name, image and description, and can disable a space. Only admins and space admins can delete a space or change its quota. A space admin sees all spaces in the admin settings, but sees their content only when they are a member themselves.

{{< figure src="/images/posts/spaces-freigaben/admin-spaces.png" width="1213" alt="Admin settings “Spaces” as a table with the columns “Manager”, “Members”, “Total quota”, “Used quota”, “Remaining quota” and “Status”." caption="The admin settings show the managers, the number of members and the quota for each space." >}}

## Limitations

Spaces can't be nested; each one stands on its own. Members with “Can manage” can share individual subfolders of a space with additional people, members with “Can edit” can't. You can't share an entire personal space, only the folders and files in it. Duplicating a space carries over files, description and quota, but not members. And there is still no way to hand a departing person's files over to someone else, as Google, Dropbox and Box offer. Until then, the only remedy is to put shared work in spaces from the start.

## Sources

- [Why Spaces?](https://docs.opencloud.eu/docs/user/spaces/why-spaces/), OpenCloud Docs, 2026-12-05
- [Space Roles](https://docs.opencloud.eu/docs/user/roles/space-roles/), OpenCloud Docs, 2026-12-05
- [Share Roles](https://docs.opencloud.eu/docs/user/roles/share-roles/), OpenCloud Docs, 2026-12-05
- [User Roles](https://docs.opencloud.eu/docs/user/roles/user-roles/), OpenCloud Docs, 2026-12-05
- [Space Quota](https://docs.opencloud.eu/docs/user/spaces/space-quota/), OpenCloud Docs, 2026-12-05
- [Graph service: deleting users (users.go, v9.2.0)](https://github.com/opencloud-eu/opencloud/blob/v9.2.0/services/graph/pkg/service/v0/users.go), GitHub, 2026-12-05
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
