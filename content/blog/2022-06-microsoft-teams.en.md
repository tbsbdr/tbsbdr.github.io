---
date: 2022-06-01
title: "Microsoft Teams Without OneDrive: ownCloud as File Storage"
kicker: "Talk · ownCloud Tech Talk 2022"
description: "Drag a file into a Microsoft Teams chat and it gets uploaded to Microsoft's servers. ownCloud's Teams integration embeds the file storage as its own section in Teams, with single sign-on through Azure AD. Only links travel through the chat, the files stay on your own server, and ownCloud alone decides who gets access. My 2022 Tech Talk, written up."
teaser: "Teams for daily work, files on your own server: only links go through the chat, and ownCloud manages access. Demo, limits and Q&A from the Tech Talk."
themen: [Talk, Sovereignty, Tech]
image: images/posts/microsoft-teams.svg
slug: microsoft-teams
---

> **Talk:** “Integrate Microsoft Teams for Safe Collaboration”, ownCloud Tech Talk, online, June 1, 2022, 25 minutes, in English, hosted by ownCloud marketing. [Video on YouTube](https://www.youtube.com/watch?v=ofTePe5h-t8)
{.vortrag}

Back then I was a product manager at ownCloud. ownCloud is a file cloud like Dropbox, OneDrive or Google Drive, but open source and self-hosted, at home or in your own data center. The Tech Talk was about a question many organizations had: they use Microsoft Teams but don't want to store sensitive files with Microsoft. I showed what the integration can and can't do, and how to set it up.

## An icon in the sidebar

The demo showed Teams in the browser, with chat and teams as usual. In the left bar there was a new icon. You can change its name and icon to match your corporate design. Clicking it shows a button to sign in with Azure AD. One click later you're signed in, no username or password, because single sign-on kicks in.

What you see next is ownCloud as you know it, just framed by Teams. To show the host a file from the project folder that was already shared with him in ownCloud, I copied the link and pasted it into our chat. He clicks it and sees the file in his ownCloud.

The idea came from watching users. Many have more than 20 browser tabs open and can't find the right one. With the integration you reach your files without switching tabs. Put differently: your most important tools sit under one roof, and in this case that roof is Teams.

## Only links in the chat

One thing stood out in the demo: the chat shows no file preview. That's on purpose. When you drop a file into a Teams chat, it first lands on a Microsoft server, and for some links Teams generates a preview automatically. We wanted nothing but the link to reach Microsoft. The goal was full GDPR compliance, with the data staying on your own hardware.

That also gives you control. In ownCloud's sharing dialog I removed the host's access with a click on the trash icon. The link is still in the chat, but it no longer works for him.

## Files tab stays, no drag and drop

We often heard two requests, and neither was possible. ownCloud can't turn off the “Files” section in Teams; that's up to Microsoft. The most you can do is unpin it so users notice it less. And you can't drag files from ownCloud into the chat, because technically the integration is a simple iframe.

## Prerequisites

- Azure Active Directory as the identity provider
- ownCloud 10.7 or later
- the ownCloud OpenID Connect extension
- the ownCloud Bridge for Teams
- for single sign-on, the ownCloud Enterprise Edition. You can test the integration without it, but then you have to enter your username and password every time.

The ownCloud documentation has detailed steps; search for Teams. For admins there's also an app in Microsoft's store that guides you through the setup.

## Questions from the audience

Does this work with the Teams desktop app? Yes. I only picked the web version because it shows the problem with too many tabs so well.

Can you share with guests outside the organization? Yes. The Teams window runs regular ownCloud, and you can do almost everything you'd normally do there, including inviting guests.

Can you edit Office documents directly? Yes. In the demo, a new Word document opened a window with Word Online and saved back to ownCloud. What I wouldn't recommend is uploading the file to Teams for co-editing, because then it sits in Azure. If you have high security requirements, you'd likely use Collabora or ONLYOFFICE on your own servers anyway.

Is a file picker planned right in the chat, so you don't have to copy the link by hand? Not at the time, but we'd had the same idea, and I took it back to the team. Even then, only links would be shared, not files.

Can ownCloud replace OneDrive as the default storage in Teams, so drag and drop into the chat works again? Not to my knowledge. Microsoft would have to allow it.

Does a new team member automatically get access to a file shared earlier? That's decided in ownCloud, not in Teams. Anyone invited to the folder, directly or through a group like “Marketing”, can open the link. For everyone else it's useless. ownCloud remains the single source of truth for permissions.

## Sources

- [Tech Talk: Integrate Microsoft Teams for safe collaboration](https://owncloud.com/blogs/tech-talk-integration-with-microsoft-teams/), ownCloud
- [Recording of the Tech Talk](https://www.youtube.com/watch?v=ofTePe5h-t8), ownCloud, YouTube
- [Integrate ownCloud into Microsoft Teams](https://doc.owncloud.com/server/10.16/admin_manual/configuration/integration/ms-teams.html), ownCloud documentation
