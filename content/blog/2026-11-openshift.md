---
date: 2026-11-05
title: "OpenCloud auf OpenShift unter restricted-v2"
kicker: "OpenCloud · OpenShift"
description: "Wer OpenShift betreibt, lässt neue Anwendungen nur unter der Standardregel `restricted-v2` laufen oder muss eine Ausnahme begründen. Der Helm-Chart von OpenCloud kommt seit 9.0.0 mit dieser Regel aus: Benutzer- und Gruppen-IDs vergibt die Plattform, eine zusätzliche Security Context Constraint ist nicht nötig. Eine Testumgebung bildet die Regeln von OpenShift nach und prüft bei jeder Änderung am Chart, dass OpenCloud zugelassen wird und Verstöße abgelehnt werden."
teaser: "Der Helm-Chart von OpenCloud läuft unter restricted-v2. Das Plattform-Team muss keine Ausnahme mehr genehmigen."
themen: [OpenCloud, Tech]
image: images/posts/openshift.svg
slug: openshift
aliases: [/2026/11/openshift/]
---

In Konzernen und Behörden entscheidet oft nicht das Fachteam, wo eine neue Anwendung läuft, sondern die Plattform, die es bereits gibt. Das ist häufig OpenShift. Ein Plattform-Team betreibt die Cluster, hat Regeln für alle Workloads festgelegt und sie mit der Informationssicherheit abgestimmt. Jede neue Anwendung muss in diese Regeln passen. Verlangt sie eine feste Benutzer-ID, Root-Rechte oder zusätzliche Linux-Capabilities, braucht sie eine Ausnahme: einen Antrag, eine Begründung, eine Freigabe und eine Dokumentation, die bei jedem Audit wieder auf den Tisch kommt. So wird aus einer Installation ein Genehmigungsverfahren.

Eine Dateiplattform, die auf eigenen Servern laufen soll, darf diesen Aufwand nicht erzeugen. Wer OpenCloud selbst betreibt, will die Kontrolle über seine Daten behalten, ohne dafür mehr Arbeit zu haben als mit einem Cloud-Dienst. Dazu gehört, dass OpenCloud sich nach der Plattform richtet und nicht umgekehrt.

## Security Context Constraints und restricted-v2

OpenShift lässt Pods über Security Context Constraints (SCCs) zu. Für gewöhnliche Workloads gilt `restricted-v2`, die strengste der mitgelieferten SCCs. Sie verbietet, dass ein Prozess seine Rechte ausweitet, entfernt alle Linux-Capabilities, verlangt einen Benutzer ohne Root-Rechte und das Seccomp-Profil `RuntimeDefault`. Das entspricht weitgehend dem Pod Security Standard `restricted` von Kubernetes.

Ein Unterschied bringt viele Helm-Charts zu Fall: Unter OpenShift gehört zu jedem Namespace ein Bereich von Benutzer-IDs, aus dem die Plattform jedem Pod seine UID und seine `fsGroup` zuteilt. Fordert ein Pod eine ID außerhalb dieses Bereichs an, etwa die verbreitete `1000`, wird er abgelehnt. Zugelassene Pods laufen mit einer UID, die im Image gar nicht vorkommt, und mit der Gruppe 0. Software, die einen bestimmten Benutzer erwartet, scheitert daran. Das Plattform-Team kann ihr dann nur eine großzügigere SCC wie `anyuid` gewähren und genau diese Ausnahme soll vermieden werden.

## Neue Werte im Helm-Chart

Bisher standen die Sicherheitseinstellungen fest in den Templates des Charts, darunter `fsGroup: 1000` für alle Pods. Seit der Umstellung liegen sie in 2 Werten: `podSecurityContext` für den Pod und `containerSecurityContext` für die Container. Die Standardwerte erfüllen den Pod Security Standard `restricted`, OpenCloud läuft also auch in Kubernetes-Namespaces, die ihn erzwingen. Eine UID legt `containerSecurityContext` bewusst nicht fest, weil das OpenCloud-Image bereits einen numerischen Benutzer ohne Root-Rechte mitbringt.

Für OpenShift setzt man `podSecurityContext` auf `null`. Ein leeres `{}` reicht nicht, weil Helm Werte zusammenführt und dabei die `fsGroup` aus den Standardwerten behielte. Einige Container verwenden Images, die als Root starten oder ihren Benutzer nur mit Namen angeben: der Server für gemeinsames Bearbeiten (yjs), der Init-Container für ein eigenes Theme, die Init-Container, die auf die NATS-Streams warten, und der Pod für `helm test`. Diese Container legen standardmäßig eine UID fest. Für OpenShift wird sie mit `null` entfernt, damit die Plattform sie vergibt. Der Chart enthält die nötigen Einstellungen als Beispiel-Datei, die man nach den eigenen Werten an `helm install` übergibt.

Danach laufen alle OpenCloud-Pods unter `restricted-v2`. Eine eigene SCC bringt der Chart nicht mit und das Plattform-Team muss keine gewähren. Prüfen lässt sich das an der Annotation `openshift.io/scc` der Pods.

## Tests mit nachgebildetem OpenShift in der CI

Die Release Notes nennen Rückmeldungen von Kunden als Anlass. Damit die Kompatibilität auch nach künftigen Änderungen hält, prüft die Testsuite des Charts sie bei jedem Pull Request und auf dem Hauptzweig. Sie installiert OpenCloud in einem leichtgewichtigen Kubernetes-Cluster (k3d), der die Regeln von `restricted-v2` nachbildet. Der Namespace erzwingt den Pod Security Standard `restricted`. Eine ValidatingAdmissionPolicy übernimmt den Teil, den Kubernetes nicht kennt: Sie lehnt jede `runAsUser` und jede `fsGroup` außerhalb eines festen Bereichs ab, bei Pods ebenso wie bei Deployments, StatefulSets, Jobs und CronJobs. Die OpenCloud-Pods bekommen eine UID aus diesem Bereich zugeteilt, so wie OpenShift es täte.

Geprüft wird in beide Richtungen. Alle Pods müssen mit der zugeteilten UID laufen und das Kommando `id` in den Containern muss sie bestätigen. Anschließend laufen die End-to-End-Tests der Weboberfläche gegen die Installation. Ein Testpod, der alle Regeln einhält, muss zugelassen werden. 4 weitere müssen abgelehnt werden, und zwar aus dem erwarteten Grund: einer mit fremder UID auf Pod-Ebene, einer mit fremder UID im Container, einer mit fremder `fsGroup` und einer, der die Ausweitung von Rechten nicht abschaltet. Der zugelassene Pod stellt sicher, dass die Ablehnungen nicht von einer Regel stammen, die alles verweigert. Migrations-Jobs, den Theme-Container und den Testpod von `helm test`, die bei einer Neuinstallation nicht entstehen, schickt ein serverseitiger Probelauf durch dieselbe Prüfung.

## Grenzen

Die Nachbildung ist kein OpenShift. Die Auswahl und Priorität mehrerer SCCs, SELinux-Labels und Routes bildet sie nicht ab. Der Chart legt Ingress-Objekte an, aus denen OpenShift selbst Routes erzeugt. Nach der Installation sollte man prüfen, ob Route und TLS-Terminierung so aussehen wie erwartet.

Angepasst ist OpenCloud selbst. Dienste, die OpenCloud braucht, etwa Keycloak, PostgreSQL, NATS oder OpenSearch, betreibt man auf OpenShift mit den Operatoren und Charts, die die Plattform dafür vorsieht. Der experimentelle LeilFS-Mount braucht einen privilegierten Container und gehört nicht auf OpenShift.

Laut der Funktionsübersicht in der Dokumentation gehört der Betrieb auf Kubernetes, OpenShift eingeschlossen, zum Umfang der Professional- und der Premium-Subscription.

## Quellen

- [Release 9.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v9.0.0), GitHub
- [Features: Kubernetes Deployment](https://docs.opencloud.eu/docs/admin/features/), OpenCloud Docs
- [Managing security context constraints](https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/authentication_and_authorization/managing-pod-security-policies), Red Hat Documentation
- [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/), Kubernetes Documentation
- [Validating Admission Policy](https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/), Kubernetes Documentation
