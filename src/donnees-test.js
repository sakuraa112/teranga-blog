// Articles rédigés à partir de sources institutionnelles et de documentation officielle.
// Le schéma reste compatible avec les articles du projet : id, userId, title, body.
export const articlesDeTest = [
  {
    id: 1,
    userId: 1,
    title: "Une intelligence artificielle digne de confiance garde l’humain aux commandes",
    body: `L’intelligence artificielle peut aider à analyser des informations et à automatiser certaines tâches. Mais son utilité ne suffit pas à garantir qu’un système soit juste ou respectueux des personnes. Les données utilisées, les choix de conception et le contexte d’utilisation peuvent produire des erreurs ou des traitements inéquitables.\n\nL’UNESCO recommande donc de placer les droits humains et la dignité au centre du cycle de vie des systèmes d’IA. La transparence et l’équité comptent, tout comme la responsabilité humaine : une décision importante ne devrait pas être abandonnée à une machine sans contrôle ni recours.\n\nCette approche concerne aussi des sujets concrets comme la gouvernance des données, l’environnement, l’éducation et la santé. Pour un projet numérique, elle invite à se demander quelles personnes sont touchées, quelles données sont nécessaires et comment expliquer ou contester un résultat.\n\nSource : UNESCO, « Recommandation sur l’éthique de l’intelligence artificielle ».\nDate de la source : page publiée le 30 août 2023, mise à jour le 19 janvier 2026.\nLien : https://www.unesco.org/fr/articles/recommandation-sur-lethique-de-lintelligence-artificielle?hub=66768\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 2,
    userId: 1,
    title: "Le cloud : louer des ressources informatiques à la demande",
    body: `Le cloud computing permet d’utiliser, par Internet, des ressources informatiques hébergées à distance, comme du calcul, du stockage ou des outils de développement. Une équipe peut ainsi commencer avec peu de capacité, puis ajuster les ressources à ses besoins au lieu d’acheter et d’administrer tout le matériel elle-même.\n\nLes services sont souvent décrits en trois familles. Avec l’IaaS, le fournisseur met à disposition des ressources d’infrastructure. Le PaaS fournit une plateforme pour développer et déployer des applications. Le SaaS donne accès à un logiciel prêt à l’emploi. Ces modèles correspondent à des niveaux différents de contrôle et de gestion laissés au client.\n\nLe cloud ne supprime pas les décisions techniques : il faut choisir le modèle adapté, surveiller les coûts et comprendre où sont hébergées les données et qui en assure la gestion. La souplesse vient avec une responsabilité de configuration et de suivi.\n\nSource : Google Cloud, « Qu’est-ce que le cloud computing ? ».\nDate de la source : page sans date de publication indiquée ; consultée le 1er décembre 2026.\nLien : https://cloud.google.com/learn/what-is-cloud-computing?hl=fr\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 3,
    userId: 1,
    title: "La double authentification ajoute une barrière aux comptes",
    body: `Un mot de passe volé ou réutilisé peut suffire à ouvrir un compte. L’authentification multifacteur (MFA) demande une preuve supplémentaire lors de la connexion, par exemple une validation sur un appareil ou un code temporaire. Cette seconde étape complique l’accès pour une personne qui ne possède que le mot de passe.\n\nLa MFA mérite d’être activée en priorité sur les comptes de messagerie, les services financiers et les outils d’administration, car ils donnent souvent accès à d’autres informations ou comptes. Il faut aussi protéger les méthodes de récupération et garder à jour les coordonnées associées au compte.\n\nLa MFA ne rend pas un compte invulnérable : une personne peut encore être trompée par une fausse demande de validation ou perdre l’accès à son appareil. Elle complète donc les mots de passe uniques, la vigilance face aux messages suspects et les options de récupération sécurisées.\n\nSource : CISA, « Secure Our World : 4 Easy Ways to Stay Safe Online ».\nDate de la source : fiche publiée en septembre 2024 ; consultée le 1er décembre 2026.\nLien : https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 4,
    userId: 1,
    title: "Entraîner une IA avec des données personnelles demande de la transparence",
    body: `Lorsqu’une organisation collecte ou réutilise des données personnelles pour développer un système d’IA, les personnes doivent pouvoir comprendre l’usage qui en est fait. La CNIL rappelle que l’information doit expliquer notamment les finalités et les modalités du traitement, afin que chacun puisse exercer ses droits.\n\nPour un projet, cela commence par un inventaire des données nécessaires, de leur provenance et des personnes concernées. Une documentation claire aide aussi l’équipe à vérifier qu’elle ne conserve pas des informations sans raison et à répondre aux demandes d’accès ou d’opposition.\n\nLa transparence n’est pas seulement une mention dans une politique de confidentialité : elle doit permettre aux personnes de se repérer et d’agir.\n\nSource : CNIL, « IA : informer les personnes concernées ».\nDate de la source : 7 février 2025.\nLien : https://www.cnil.fr/fr/ia-informer-les-personnes-concernees\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 5,
    userId: 1,
    title: "Les droits sur les données comptent aussi pendant le développement d’une IA",
    body: `Les données utilisées pour concevoir un système d’IA peuvent concerner des personnes identifiables. La CNIL rappelle que ces personnes disposent de droits, notamment d’accès, de rectification ou d’opposition selon le contexte. L’organisation qui développe le système doit prévoir des moyens permettant de traiter les demandes et d’expliquer l’usage des données.\n\nEn pratique, un projet gagne à documenter la provenance des jeux de données, les règles de conservation et le point de contact pour les demandes. Il faut également faire le lien entre l’information communiquée aux personnes et les procédures internes : une promesse de transparence doit pouvoir se traduire par une réponse concrète.\n\nCes étapes rendent la gestion des données plus compréhensible et aident les équipes à repérer les risques avant le déploiement.\n\nSource : CNIL, « IA : respecter et faciliter l’exercice des droits des personnes concernées ».\nDate de la source : 7 février 2025.\nLien : https://cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 6,
    userId: 1,
    title: "Cartographier les risques d’une IA avant son déploiement",
    body: `Un modèle d’IA ne présente pas les mêmes risques dans tous les contextes. Le cadre AI RMF du NIST propose aux organisations une démarche volontaire pour mieux comprendre et gérer les risques tout au long de la conception, du développement et de l’utilisation d’un système.\n\nUne équipe peut commencer par préciser l’usage prévu, les personnes touchées et les conséquences possibles d’une erreur. Elle peut ensuite attribuer des responsabilités, surveiller les résultats et réviser ses choix lorsque le contexte change. Cette démarche relie les questions techniques aux effets réels sur les utilisateurs.\n\nLe cadre n’est pas une certification automatique ni une garantie de résultat. Il sert plutôt de vocabulaire commun pour organiser l’analyse et l’amélioration continue.\n\nSource : NIST, « Artificial Intelligence Risk Management Framework (AI RMF 1.0) ».\nDate de la source : 26 janvier 2023.\nLien : https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 7,
    userId: 1,
    title: "Le règlement européen sur l’IA s’appuie sur les niveaux de risque",
    body: `Le règlement européen sur l’intelligence artificielle établit des règles harmonisées pour les systèmes d’IA. Il distingue plusieurs catégories de risques et attache des obligations particulières à certains usages, plutôt que d’appliquer une seule règle identique à toutes les applications.\n\nPour les concepteurs et les organisations qui déploient une IA, cela invite à commencer par identifier l’usage réel du système et le rôle de chaque acteur. Les exigences peuvent porter sur la documentation, la qualité des données, la transparence ou le contrôle humain selon la catégorie concernée.\n\nLe texte prévoit une application progressive de ses dispositions. Toute organisation concernée doit donc vérifier la version et le calendrier applicables à son cas au lieu de s’appuyer sur un résumé ancien.\n\nSource : Union européenne, règlement (UE) 2024/1689, dit « AI Act », EUR-Lex.\nDate de la source : publié au Journal officiel le 12 juillet 2024 ; version consolidée consultée le 1er décembre 2026.\nLien : https://eur-lex.europa.eu/eli/reg/2024/1689\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 8,
    userId: 1,
    title: "À l’école, l’IA générative doit soutenir l’apprentissage",
    body: `Les outils génératifs peuvent aider à explorer une idée, reformuler un texte ou proposer un point de départ. En contexte éducatif, leur usage doit cependant préserver le rôle des enseignants et la capacité des élèves à apprendre par eux-mêmes. L’UNESCO recommande une approche centrée sur l’humain, accompagnée de protections pour les données et d’un cadre adapté.\n\nUn établissement peut préciser les usages acceptables, apprendre aux élèves à vérifier les réponses et discuter des limites des outils. Cette préparation évite de confondre une réponse fluide avec une réponse exacte ou adaptée au programme.\n\nL’objectif est de faire de l’IA un outil pédagogique encadré, dont les bénéfices et les risques sont examinés avec les personnes concernées.\n\nSource : UNESCO, « Guidance for generative AI in education and research ».\nDate de la source : publiée le 7 septembre 2023 ; mise à jour le 16 janvier 2026.\nLien : https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 9,
    userId: 1,
    title: "Pourquoi une réponse d’IA générative doit être vérifiée",
    body: `Un modèle génératif peut produire une affirmation fausse avec beaucoup d’assurance. Le NIST décrit ce phénomène comme une « confabulation » : un résultat peut être erroné, contredire une information donnée plus tôt ou s’éloigner de la demande. La fluidité du texte ne prouve donc pas sa justesse.\n\nPour un usage professionnel ou scolaire, il est utile de vérifier les faits auprès de sources indépendantes, de contrôler les citations et de demander une revue humaine lorsque les conséquences d’une erreur sont importantes. Les équipes peuvent aussi tester leurs systèmes sur des exemples représentatifs avant de les mettre à disposition.\n\nLa règle pratique est simple : traiter la sortie comme une proposition à examiner, pas comme une autorité.\n\nSource : NIST, « Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile ».\nDate de la source : 26 juillet 2024.\nLien : https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 10,
    userId: 1,
    title: "Repérer un message d’hameçonnage avant de cliquer",
    body: `Un message d’hameçonnage cherche à pousser son destinataire à ouvrir une pièce jointe, visiter un faux site ou transmettre des informations. Il peut jouer sur l’urgence, une menace ou une offre trop belle pour être vraie. Une adresse d’expéditeur ou un lien qui ne correspond pas à l’organisation annoncée est un autre indice à examiner.\n\nEn cas de doute, évitez de répondre ou d’utiliser le lien du message. Ouvrez plutôt le site officiel en saisissant son adresse connue, puis signalez le message selon les consignes de votre organisation et supprimez-le.\n\nLa sensibilisation aide, mais elle ne remplace pas les protections techniques et une procédure simple de signalement.\n\nSource : CISA, « Secure Our World : 4 Easy Ways to Stay Safe Online ».\nDate de la source : fiche publiée en septembre 2024 ; consultée le 1er décembre 2026.\nLien : https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 11,
    userId: 1,
    title: "Un gestionnaire de mots de passe aide à éviter les réutilisations",
    body: `Réutiliser le même mot de passe sur plusieurs services permet à la fuite d’un seul compte d’en menacer d’autres. Un gestionnaire peut générer et conserver des mots de passe longs et différents, puis les remplir sur les sites concernés. Cela réduit la nécessité de mémoriser chaque secret.\n\nIl faut protéger le gestionnaire lui-même avec un mot de passe maître robuste et, si possible, une authentification multifacteur. Les options de récupération doivent aussi être conservées dans un endroit sûr.\n\nUn gestionnaire est un outil parmi d’autres : vérifiez l’adresse du site avant de vous connecter et ne communiquez jamais un code de validation à un interlocuteur inattendu.\n\nSource : CISA, « Secure Our World : 4 Easy Ways to Stay Safe Online ».\nDate de la source : fiche publiée en septembre 2024 ; consultée le 1er décembre 2026.\nLien : https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 12,
    userId: 1,
    title: "Les mises à jour corrigent des failles déjà connues",
    body: `Les mises à jour de logiciels apportent de nouvelles fonctions, mais elles corrigent aussi des défauts qui peuvent être exploités. Reporter longtemps une mise à jour laisse parfois un appareil exposé à des problèmes déjà documentés.\n\nActivez les mises à jour automatiques lorsque c’est possible et maintenez à jour le système, le navigateur et les applications courantes. Dans une organisation, il faut prévoir une méthode pour appliquer les correctifs sans interrompre les services essentiels et vérifier que les appareils concernés ont bien été mis à jour.\n\nLa mise à jour ne protège pas contre toutes les attaques, mais elle réduit une catégorie de risques évitables.\n\nSource : CISA, « Secure Our World : 4 Easy Ways to Stay Safe Online ».\nDate de la source : fiche publiée en septembre 2024 ; consultée le 1er décembre 2026.\nLien : https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 13,
    userId: 1,
    title: "Les risques OWASP 2025 invitent à sécuriser toute la chaîne logicielle",
    body: `L’OWASP Top 10:2025 recense des catégories de risques importants pour les applications web. La liste comprend notamment les erreurs de contrôle d’accès, les mauvaises configurations, les défaillances de la chaîne d’approvisionnement logicielle, les défauts cryptographiques et les injections.\n\nCette édition élargit la notion de composants vulnérables à l’ensemble de la chaîne logicielle : dépendances, outils de compilation et infrastructure de distribution. Une application peut donc être fragilisée par un élément indirect, même si son code principal paraît correct.\n\nLa liste est un outil de sensibilisation, pas une preuve qu’une application est sûre. Elle aide à orienter les revues de conception, les contrôles d’accès et la gestion des dépendances.\n\nSource : OWASP, « OWASP Top 10:2025 ».\nDate de la source : édition 2025 ; consultée le 1er décembre 2026.\nLien : https://top10.owasp.org/2025/\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 14,
    userId: 1,
    title: "Des sauvegardes restaurables limitent les dégâts d’un rançongiciel",
    body: `Un rançongiciel peut rendre des fichiers inaccessibles et se propager aux ressources auxquelles il peut accéder. La CNIL souligne que l’absence de sauvegarde, un réseau insuffisamment cloisonné et des outils non mis à jour peuvent aggraver les conséquences.\n\nDes copies hors ligne, récentes et stockées séparément de l’environnement de production facilitent une restauration depuis des données saines. Il faut aussi tester périodiquement qu’elles peuvent être restaurées : une sauvegarde jamais essayée peut ne pas répondre aux besoins lors d’une crise.\n\nLa segmentation et des droits d’écriture limités peuvent réduire le nombre de ressources qu’un programme malveillant peut atteindre.\n\nSource : CNIL, « Multiplication des attaques par rançongiciel : comment limiter les risques ? ».\nDate de la source : 23 avril 2021.\nLien : https://www.cnil.fr/fr/cybersecurite/multiplication-des-attaques-par-rancongiciel-comment-limiter-les-risques\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 15,
    userId: 1,
    title: "Préparer la réponse à incident avant la première alerte",
    body: `Un incident de cybersécurité se gère plus efficacement lorsque les rôles, les moyens de contact et les étapes de décision sont connus à l’avance. Le guide NIST SP 800-61 Rev. 3 relie la réponse aux incidents à la gestion globale des risques : se préparer, détecter, répondre, rétablir les services et tirer des enseignements.\n\nUne organisation peut désigner les responsables, conserver des moyens de contact accessibles en cas d’indisponibilité des outils habituels et définir comment préserver les éléments utiles à l’analyse. Des exercices permettent ensuite de repérer les zones floues avant qu’un incident réel ne survienne.\n\nLe plan doit être adapté à la taille de l’organisation et révisé après les changements importants ou les incidents.\n\nSource : NIST, « SP 800-61 Rev. 3: Incident Response Recommendations and Considerations ».\nDate de la source : avril 2025.\nLien : https://csrc.nist.gov/pubs/sp/800/61/r3/final\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 16,
    userId: 1,
    title: "Le cloud se reconnaît à ses ressources partagées et mesurées",
    body: `Le NIST décrit le cloud computing comme un accès réseau à la demande à un ensemble partagé de ressources configurables, par exemple des serveurs, du stockage, des réseaux et des applications. Ces ressources peuvent être rapidement attribuées puis libérées, sans intervention lourde du fournisseur à chaque demande.\n\nLa définition met aussi en avant des caractéristiques comme le libre-service, l’accès réseau, le regroupement des ressources, l’élasticité et la mesure de l’utilisation. Cette dernière aide à suivre la consommation et, selon le service, à relier les coûts aux ressources réellement utilisées.\n\nCette définition commune facilite la comparaison des offres, même si chaque fournisseur organise ses produits différemment.\n\nSource : NIST, « The NIST Definition of Cloud Computing », SP 800-145.\nDate de la source : septembre 2011.\nLien : https://csrc.nist.gov/pubs/sp/800/145/final\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 17,
    userId: 1,
    title: "Externaliser des données dans le cloud demande d’examiner la sécurité",
    body: `Le cloud public déplace une partie des données et des services hors des locaux d’une organisation. Le NIST rappelle que ce choix soulève des questions de sécurité et de confidentialité : qui peut accéder aux données, quelles protections sont en place, et comment les services continueront-ils à fonctionner en cas de problème ?\n\nAvant de confier une application à un prestataire, l’organisation peut inventorier les données, évaluer leur sensibilité, examiner les contrôles disponibles et clarifier les responsabilités contractuelles. Il faut aussi prévoir comment récupérer les informations et changer de service si les besoins évoluent.\n\nLe recours au cloud ne transfère pas automatiquement toutes les responsabilités de protection au fournisseur.\n\nSource : NIST, « Guidelines on Security and Privacy in Public Cloud Computing », SP 800-144.\nDate de la source : décembre 2011.\nLien : https://csrc.nist.gov/pubs/sp/800/144/final\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 18,
    userId: 1,
    title: "Dans le cloud, la sécurité se partage entre fournisseur et client",
    body: `Un fournisseur cloud protège et exploite l’infrastructure qui fait fonctionner ses services. Le client garde des tâches qui varient selon le produit utilisé : gérer les comptes et les permissions, protéger ses données, maintenir certaines machines virtuelles et configurer ses applications.\n\nAvec un service d’infrastructure, le client conserve davantage de contrôle et de tâches d’administration. Les services plus gérés déplacent une partie des opérations vers le fournisseur, mais ne dispensent pas de configurer correctement les accès et les données.\n\nIl est donc utile de vérifier le modèle de responsabilité associé à chaque service plutôt que de supposer que « dans le cloud » signifie « entièrement sécurisé par le fournisseur ».\n\nSource : AWS, « Shared Responsibility Model ».\nDate de la source : page sans date de publication indiquée ; consultée le 1er décembre 2026.\nLien : https://aws.amazon.com/compliance/shared-responsibility-model/\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 19,
    userId: 1,
    title: "Régions et zones : comprendre les domaines de panne du cloud",
    body: `Les fournisseurs organisent leurs infrastructures en emplacements géographiques et en zones. Ces zones servent notamment à isoler certains domaines de panne : une ressource placée dans une seule zone peut être affectée si cette zone rencontre un problème.\n\nPour un service important, répartir des composants redondants entre plusieurs zones peut aider à maintenir la disponibilité lors d’une panne localisée. Une architecture multi-région peut répondre à des besoins différents, par exemple face à un incident touchant une région entière, mais elle demande davantage de conception et d’exploitation.\n\nLa redondance doit être testée et accompagnée d’une stratégie de bascule ; le simple fait d’utiliser le cloud ne garantit pas la continuité.\n\nSource : Google Cloud, « Building blocks of reliability in Google Cloud ».\nDate de la source : dernière révision le 23 septembre 2026.\nLien : https://docs.cloud.google.com/architecture/infra-reliability-guide/building-blocks\nDate de rédaction : 1er décembre 2026.`,
  },
  {
    id: 20,
    userId: 1,
    title: "La haute disponibilité se conçoit et se mesure",
    body: `Une application disponible dans une zone peut s’arrêter si cette zone devient indisponible. La documentation de fiabilité de Google Cloud compare des déploiements en zone unique, dans plusieurs zones d’une région et dans plusieurs régions. La redondance peut augmenter la résilience, mais les résultats réels dépendent du service, de sa configuration et des engagements de niveau de service applicables.\n\nAvant de répliquer partout, définissez le niveau de disponibilité attendu, le temps de reprise acceptable et les données qui doivent être récupérées. Puis testez la perte d’un composant ou d’un emplacement et mesurez le temps de bascule.\n\nUne architecture fiable est une décision vérifiée par des essais, pas une propriété automatique de l’infrastructure.\n\nSource : Google Cloud, « Building blocks of reliability in Google Cloud ».\nDate de la source : dernière révision le 23 septembre 2026.\nLien : https://docs.cloud.google.com/architecture/infra-reliability-guide/building-blocks\nDate de rédaction : 1er décembre 2026.`,
  },
];

export const commentairesDeTest = [
  { id: 1, postId: 1, name: "Awa", body: "Très clair, merci." },
  { id: 2, postId: 1, name: "Pape", body: "J'aurais ajouté un schéma." },
];
