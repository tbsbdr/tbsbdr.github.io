---
date: 2023-08-26
title: "Terraform wird geforkt"
kicker: "Terraform"
description: "HashiCorps Lizenzwechsel bei Terraform und der Fork OpenTF zeigen, warum Open-Source-Hersteller sich gegen Trittbrettfahrer schützen müssen."
categories: [Open Source, Markt]
slug: terraform-wird-geforkt
---

Gift, so nennen es die Autoren des OpenTF-Manifests. Die neue Lizenz für Terraform sei eine „poison pill“, über Nacht seien Zehntausende Unternehmen, vom Einzelbetrieb bis zum Großkonzern, in einer Wirklichkeit aufgewacht, in der das Fundament ihrer Infrastruktur plötzlich ein rechtliches Risiko darstellt. Fünf Tage zuvor, am 10. August, hatte HashiCorp angekündigt, alle künftigen Versionen seiner Produkte nicht mehr unter der Mozilla Public License 2.0 zu veröffentlichen, sondern unter der Business Source License 1.1. Betroffen sind Terraform, Vault, Consul, Nomad, Packer und weitere Werkzeuge, auf denen ein großer Teil der Automatisierung in heutigen Rechenzentren und Cloud-Umgebungen beruht. Am 25. August folgte, was das Manifest angedroht hatte. Nach Angaben der Initiatoren haben mehr als hundert Unternehmen und rund 400 Einzelpersonen zugesagt, das Projekt zu unterstützen. Ihre Entwickler haben Terraform unter dem Namen OpenTF abgespalten, das unter das Dach der Linux Foundation wechseln soll.

Die Empörung ist verständlich, sie verfehlt aber den Kern dessen, was geschehen ist. HashiCorp hat nicht die Rechte seiner Nutzer beschnitten, sondern die seiner Konkurrenten.

## Was die neue Lizenz verbietet

Armon Dadgar, Mitgründer von HashiCorp, begründet den Schritt in seinem Blogbeitrag mit einem Satz, der an frühere Lizenzwechsel erinnert. Es gebe andere Anbieter, die reine Open-Source-Modelle und die Arbeit der Gemeinschaft für ihre eigenen kommerziellen Ziele nutzen, ohne nennenswert zurückzugeben. Open Source habe die Hürde gesenkt, Innovationen zu kopieren und über bestehende Vertriebskanäle zu verkaufen. Die Business Source License erlaubt nach der FAQ des Unternehmens weiterhin das Kopieren, Verändern und Weitergeben des Codes, auch den kommerziellen Einsatz im eigenen Haus. Ausgeschlossen ist nur ein konkurrierendes Angebot, also ein Produkt oder Dienst für Dritte, der sich wesentlich mit den kommerziellen Angeboten von HashiCorp überschneidet, etwa Terraform als gehosteter Dienst. Nach spätestens vier Jahren fällt jeder Stand automatisch wieder unter die Mozilla Public License.

Für ein Unternehmen, das Terraform nutzt, um seine eigene Infrastruktur zu beschreiben, ändert sich damit nichts. Betroffen sind Firmen, deren Geschäft darin besteht, Terraform anderen als Dienst anzubieten. Dass unter den ersten Unterzeichnern des Manifests Gruntwork, Spacelift und env0 stehen, Firmen, deren Geschäft auf Terraform aufbaut, ist kein Zufall. Spacelift und env0 haben zugesagt, jeweils fünf Vollzeitstellen für mindestens fünf Jahre zu finanzieren. Wer in diesem Streit von einer Bedrohung der gesamten Gemeinschaft spricht, vertritt zu einem erheblichen Teil die Interessen von Anbietern, die mit HashiCorps Arbeit Umsatz machen und nun befürchten müssen, künftige Versionen nicht mehr verwenden zu dürfen.

Das macht ihre Sorge nicht unbegründet. Das Manifest weist zu Recht darauf hin, dass die Formulierung „konkurrierendes Angebot“ unscharf ist und dass HashiCorp ihre Auslegung jederzeit ändern könnte, sobald sich das eigene Produktangebot verändert. Wer heute nicht konkurriert, kann es morgen tun, ohne selbst etwas geändert zu haben. Diese Unsicherheit ist ein realer Schaden, auch für Anwender, die sich auf Werkzeuge rund um Terraform verlassen.

## Ein bekanntes Muster

HashiCorp nennt in seiner Ankündigung selbst die Vorbilder. Couchbase, Cockroach Labs, Sentry und MariaDB, die die Business Source License 2013 entwickelt hat, verwenden sie bereits, Confluent, MongoDB, Elastic und Redis Labs haben andere Lizenzen mit Einschränkungen für den kommerziellen Gebrauch eingeführt. MongoDB hat 2018 die Server Side Public License geschaffen, Elastic ist im Januar 2021 gefolgt, nachdem Amazon den Suchdienst über Jahre als eigenes Produkt verkauft hatte, ohne nennenswert zum Projekt beizutragen. In beiden Fällen ließ sich der Lizenzwechsel als Notwehr verstehen, weil ein Hyperscaler die Software eines kleineren Herstellers mit seinem überlegenen Vertrieb gegen diesen ausspielte.

Bei HashiCorp liegt der Fall etwas anders, weil sich der Konflikt weniger gegen die großen Cloud-Anbieter richtet, mit denen das Unternehmen nach eigener Darstellung eng zusammenarbeitet, als gegen kleinere Firmen, die auf Terraform eigene Plattformen gebaut haben. Am Grundproblem ändert das nichts. Ein Hersteller, der jedes Jahr nach eigenen Angaben zweistellige Millionenbeträge in Forschung und Entwicklung seiner Open-Source-Produkte steckt, finanziert diese Arbeit über zahlende Kunden. Wenn Wettbewerber dieselbe Software ohne diesen Aufwand verkaufen können, fehlt dem Hersteller auf Dauer das Geld für die Arbeit, von der alle leben. Die Mozilla Public License schützt dagegen nicht, weil sie ihre Bedingungen an die Weitergabe von Software knüpft und nicht an ihren Betrieb als Dienst.

## Wem man vertraut, wenn man Open Source nutzt

Aufschlussreicher als der Lizenzwechsel selbst ist, was er über die Erwartungen der Nutzer verrät. Viele Unternehmen haben Terraform eingesetzt, weil es Open Source war. Daraus haben sie geschlossen, dass es das bleiben würde. Diese Schlussfolgerung war nie gedeckt. Ein Projekt, dessen Urheberrechte bei einer einzelnen Firma liegen, kann diese Firma jederzeit unter eine andere Lizenz stellen. Eine Firma unter Wachstumsdruck wird es irgendwann tun, wenn ihr Geschäftsmodell in Gefahr gerät. Die Lizenz beschreibt, was heute erlaubt ist. Über die Zukunft entscheidet, wem der Code gehört und wie die Entscheidungen im Projekt fallen.

Die Initiatoren von OpenTF haben das verstanden, denn ihr Versprechen besteht weniger aus einer Lizenz als aus einer Governance. Das Projekt soll gemeinschaftlich gesteuert werden, Beiträge sollen nach ihrem Nutzen für die Gemeinschaft angenommen werden und nicht nach ihrer Wirkung auf einen bestimmten Anbieter. Eine Stiftung soll sicherstellen, dass niemand die Lizenz wieder ändern kann. Ob das gelingt, hängt davon ab, ob die beteiligten Firmen über Jahre Entwickler für ein Projekt abstellen, an dem sie nicht exklusiv verdienen. Die Erfahrung mit kritischer Open-Source-Infrastruktur, die über Jahre von wenigen Freiwilligen getragen wurde, spricht nicht für allzu viel Zuversicht.

Wer Open-Source-Komponenten in seine Produkte oder seinen Betrieb einbaut, wird deshalb neben der Lizenz klären müssen, wer die Rechte am Code hält, wovon dieser Eigentümer lebt und ob es eine Stiftung oder eine breite Gruppe von Beitragenden gibt, die einen Fork tragen könnten. In den meisten Architekturentscheidungen kommt diese Prüfung bisher nicht vor. Ein Projekt, das von einer Firma mit Risikokapital entwickelt wird, ist ein anderes Risiko als eines, das unter dem Dach einer Stiftung von mehreren Konkurrenten gepflegt wird, auch wenn beide dieselbe Lizenzdatei enthalten.

HashiCorp hat mit seinem Schritt kein Versprechen gebrochen, das es je gegeben hätte. Es hat eine Annahme widerlegt, die viele Nutzer stillschweigend getroffen haben, nämlich dass ein Hersteller seine Arbeit dauerhaft verschenkt, auch wenn andere sie gegen ihn verkaufen. Das ist unbequem, aber es ist ehrlicher als die Alternative, in der ein ausgehungerter Hersteller das Projekt irgendwann verkommen lässt. Wer Open Source ernst nimmt, wird sich daran gewöhnen müssen, dass es nicht nur auf die Freiheit des Codes ankommt, sondern auch darauf, wer für seine Weiterentwicklung bezahlt.

## Quellen

- [HashiCorp adopts Business Source License](https://web.archive.org/web/20230810210303/https://www.hashicorp.com/blog/hashicorp-adopts-business-source-license), Armon Dadgar, HashiCorp Blog, 2023-08-10
- [HashiCorp Licensing FAQ](https://web.archive.org/web/20230810221016/https://www.hashicorp.com/license-faq), HashiCorp, 2023-08-10
- [The OpenTF Manifesto](https://web.archive.org/web/20230815193254/https://opentf.org/), OpenTF, 2023-08-15
- [OpenTF Announces Fork of Terraform](https://web.archive.org/web/20230825145742/https://opentf.org/announcement), OpenTF, 2023-08-25
- [Doubling down on open, Part II](https://www.elastic.co/blog/licensing-change), Shay Banon, Elastic Blog, 2021-01-14
- [Amazon: NOT OK - why we had to change Elastic licensing](https://www.elastic.co/blog/why-license-change-AWS), Shay Banon, Elastic Blog, 2021-01-19
- [MongoDB Issues New Server Side Public License For MongoDB Community Server](https://www.mongodb.com/company/newsroom/press-releases/mongodb-issues-new-server-side-public-license-for-mongodb-community-server), MongoDB, 2018-10-16
