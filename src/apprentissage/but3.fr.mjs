// Portfolio d'apprentissage du BUT 3, en français : compétences de niveau 3 du parcours A (RACDV).
// Intitulés : programme national du BUT Informatique, pages 19, 20 et 24.
//
// Pour chaque élément :
//   activites : projets, TD, expérience en entreprise… où il a été travaillé
//   actions   : ce que j'ai fait
//   traces    : ce que montre la preuve (et « image », comme dans but2.fr.mjs, pour une capture)
//   acquis    : compétences développées, en liste (AC seulement)
//   analyse   : en quoi cela justifie l'apprentissage
// Les composantes essentielles n'ont pas d'« actions » : l'analyse suffit.
// Dans un texte, chaque ligne est un paragraphe ; une ligne qui commence par « - » devient un élément de liste.

export default {
  description:
    "Portfolio d'apprentissage de Lucie Valette en BUT 3 Informatique : réaliser, optimiser et collaborer au niveau 3.",
  h1: "Portfolio d'apprentissage, BUT 3",
  surtitre: "Compétences de niveau 3",
  intro: [
    "Un portfolio d'apprentissage sert à montrer ce que j'ai appris en réalisant mes projets. J'y donne des preuves et j'y analyse mon travail.",
    "Le BUT Informatique est organisé en six compétences. En troisième année, mon parcours RACDV (réalisation d'applications : conception, développement, validation) en approfondit trois, jusqu'au niveau 3 : réaliser des applications, les optimiser et collaborer dans une équipe informatique.",
    "Chaque compétence se divise en deux parties. Les apprentissages critiques (AC) sont ce qu'il faut savoir faire à ce niveau. Les composantes essentielles (CE) décrivent la façon de bien le faire, par exemple en respectant les besoins du client.",
    "Cette page représente ce que j'ai acquis en BUT 3. Pour chaque élément, j'indique l'activité où je l'ai travaillé, une trace et ce que j'en retiens. Je m'appuie sur mes cours et mes projets de cette année, et sur mon stage à l'IMAG, réalisé à la fin du BUT 2.",
  ],
  competences: [
    {
      numero: 1,
      titre: "Réaliser",
      domaine: "Niveau 3 : adapter des applications sur un ensemble de supports (embarqué, web, mobile, IoT…)",
      ac: [
        {
          code: "AC31.01",
          titre: "Choisir et implémenter les architectures adaptées",
          activites: "Dans la ressource Programmation avancée (R5.A.05), nous avons développé à quatre un annuaire en ligne avec Symfony et Twig. L'objectif était de permettre à chaque utilisateur de créer un profil public, non répertorié ou privé.",
          actions: [
            "Je me suis occupée de l'entité Utilisateur, de l'inscription et du mode maintenance.",
            "Le mode maintenance doit rediriger toutes les pages vers un message. Plutôt que d'ajouter une vérification dans chaque contrôleur, j'ai écrit un écouteur d'événement. Symfony l'appelle à chaque requête, avant le contrôleur. Il lit un paramètre du fichier <code>.env</code> et redirige si la maintenance est active.",
            "Dans l'entité, je vérifie que le login et l'e-mail sont uniques. Le formulaire affiche un message si l'un des deux est déjà pris, et une contrainte dans la base de données empêche les doublons.",
          ],
          traces: "Le code de l'écouteur. La page de maintenance est exclue de la redirection, sinon elle se redirigerait vers elle-même sans fin.",
          image: {
            src: "/assets/img/but3-c1-ac1.webp",
            largeur: 1400,
            hauteur: 816,
            alt: "Code PHP de la classe MaintenanceListener, abonnée à l'événement REQUEST de Symfony. Elle ne fait rien si le mode maintenance est désactivé ou si la page demandée est /maintenance, et redirige vers la page de maintenance dans les autres cas.",
            legende: "MaintenanceListener.php",
          },
          acquis: [
            "Développer une fonctionnalité dans l'architecture de Symfony",
            "Utiliser un écouteur d'événement pour une règle qui concerne toute l'application",
            "Vérifier les données dans le formulaire et dans la base de données",
          ],
          analyse: "Avec l'écouteur d'événement, la règle est écrite une seule fois. Les autres membres de l'équipe n'ont pas eu à modifier leurs contrôleurs, et si on ajoute une page, elle est redirigée elle aussi.",
        },
        {
          code: "AC31.02",
          titre: "Faire évoluer une application existante",
          activites: "Dans le cadre de la SAÉ du semestre 5, nous reprenons à quatre Exige, un jeu d'entreprise créé dans les années 1980 et porté sur le web avec Symfony par une équipe précédente. L'objectif est de corriger et de faire évoluer cette version. La SAÉ continue au semestre 6.",
          actions: [
            "Avant de toucher au code, nous avons consacré le sprint 0 à comprendre l'état de l'application :",
            "- nous l'avons installée sur une machine neuve en suivant le README, pour voir ce qui bloquait",
            "- nous avons comparé ses résultats à ceux du jeu d'origine",
            "- nous avons testé le passage de Symfony 6.4 à la version 7.4, maintenue plus longtemps",
            "Le backlog compare deux scénarios : reprendre l'existant (157 points) ou repartir de zéro (164 points). L'écart est plus petit que l'incertitude de l'estimation. La reprise a été retenue, parce que l'application sépare déjà le côté équipe et le côté arbitre.",
          ],
          traces: [
            "Compte rendu du sprint 0 et product backlog, dont un extrait est visible dans l'AC36.04.",
            "L'essai de mise à jour a changé 87 paquets sans conflit et sans modification du code. L'application donne les mêmes résultats avant et après.",
          ],
          acquis: [
            "Analyser une application écrite par une autre équipe",
            "Comparer une reprise de l'existant et une réécriture",
            "Tester une mise à jour de framework et vérifier qu'elle ne change pas les résultats",
          ],
          analyse: "J'ai appris qu'il faut d'abord bien connaître une application avant de la faire évoluer. Pour la mise à jour de Symfony, nous ne nous sommes pas arrêtés à l'absence d'erreur. Nous avons aussi vérifié que les résultats étaient les mêmes qu'avant.",
        },
        {
          code: "AC31.03",
          titre: "Intégrer des solutions dans un environnement de production",
          activites: [
            "Dans la ressource Virtualisation, nous avons fait tourner à cinq une application Node.js et MongoDB avec Docker.",
            "J'ai aussi créé Vigie, un projet personnel : une page qui dit si les sites utilisés par les étudiants répondent.",
          ],
          actions: [
            "<strong>Avec Docker</strong>, l'application existe en deux versions. La dev sert à modifier le code. La prod utilise des versions fixées, conserve ses données et n'affiche que les avertissements. Traefik est le seul à ouvrir un port, les bases de données restent inaccessibles de l'extérieur. J'ai ajouté les deux stacks qui permettent de suivre l'ensemble une fois lancé : les logs et le monitoring.",
            "<strong>Avec Vigie</strong>, la publication est automatique. Les tests s'exécutent à chaque push, et un second workflow publie la page avec de nouvelles mesures quatre fois par jour.",
          ],
          traces: [
            "Les études de cas <a href=\"/projets/docker-monitoring/\">Docker et monitoring</a> et <a href=\"/projets/vigie/\">Vigie</a> montrent l'architecture en détail.",
            "<a href=\"https://lucie-valette.github.io/vigie/\">Vigie est en ligne</a> et <a href=\"https://github.com/lucie-valette/vigie\">son code est public</a>. Ci-dessous, les logs de la prod du projet Docker.",
          ],
          image: {
            src: "/assets/img/docker-logs-prod.webp",
            largeur: 1258,
            hauteur: 643,
            alt: "Logs de la prod dans Grafana, filtrés sur le conteneur prod_app. Une seule ligne apparaît, un avertissement : tentative d'insertion refusée, label manquant.",
            legende: "En prod, seul l'avertissement sur l'insertion refusée est conservé",
          },
          acquis: [
            "Séparer un environnement de développement et un environnement de production",
            "Suivre une application en production avec des logs et des mesures",
            "Automatiser les tests et la publication",
          ],
          analyse: "Le projet Docker m'a appris la différence entre un environnement de développement et un environnement de production. Avec Vigie, j'ai appris à publier automatiquement. Je n'ai pas encore fait les deux ensemble, c'est-à-dire déployer automatiquement des conteneurs sur un serveur.",
        },
      ],
      ce: [
        {
          code: "CE1.01",
          titre: "En respectant les besoins décrits par le client",
          activites: "Pendant mon stage à l'IMAG, j'ai développé un outil pour le personnel du laboratoire.",
          traces: "Le diagramme de cas d'utilisation, dans l'<a href=\"/projets/imag/\">étude de cas du stage</a>.",
          analyse: "Les besoins m'ont été donnés à l'oral. Je les ai structurés en cahier des charges avant de coder, puis vérifiés avec mon maître de stage : nous avons listé les droits attendus pour chaque rôle et contrôlé cette liste point par point.",
        },
        {
          code: "CE1.03",
          titre: "En appliquant les principes algorithmiques",
          activites: "Dans le TP de mathématiques en Python, j'ai programmé des transformations géométriques.",
          traces: "Le TP présenté dans l'AC32.03.",
          analyse: "J'ai découpé le problème en étapes simples. Par exemple, pour une rotation autour d'un point, j'applique trois transformations à la suite. Chaque transformation est dans une fonction que je peux réutiliser avec un autre dessin.",
        },
        {
          code: "CE1.04",
          titre: "En veillant à la qualité du code et à sa documentation",
          activites: "Dans Vigie, mon projet personnel, j'ai écrit des tests automatiques.",
          traces: "<a href=\"https://github.com/lucie-valette/vigie\">Le dépôt de Vigie</a>.",
          analyse: "Cinq tests vérifient mon code avec de fausses réponses, donc sans dépendre de l'état des sites. Ils se lancent à chaque push. La documentation a été rédigée avec l'aide d'une IA, et un fichier du dépôt précise qui a fait quoi.",
        },
        {
          code: "CE1.06",
          titre: "En choisissant les ressources techniques appropriées",
          activites: "Pendant mon stage à l'IMAG et pour Vigie, j'ai choisi les technologies moi-même.",
          traces: "Les études de cas <a href=\"/projets/imag/\">IMAG</a> et <a href=\"/projets/vigie/\">Vigie</a>.",
          analyse: [
            "À l'IMAG, j'ai comparé Laravel et Symfony, puis choisi Flight PHP, suffisant pour un module de cette taille. Vue.js et React demandaient une étape de compilation qui n'était pas prévue sur le serveur, j'ai donc pris Alpine.js.",
            "Pour Vigie, j'ai pris GitHub Actions et GitHub Pages, car ils suffisent pour mesurer et publier sans gérer de serveur.",
          ],
        },
      ],
    },
    {
      numero: 2,
      titre: "Optimiser",
      domaine: "Niveau 3 : analyser et optimiser des applications",
      ac: [
        {
          code: "AC32.01",
          titre: "Anticiper les résultats de diverses métriques (temps d'exécution, occupation mémoire, montée en charge...)",
          activites: "Dans la ressource Virtualisation, nous avons dû choisir les limites de mémoire et de processeur des quinze conteneurs de notre projet Docker. L'objectif était que tout tienne sur une seule machine.",
          actions: [
            "Sans limite, un seul conteneur peut prendre toute la mémoire de la machine. Nous avons lancé toutes les stacks, relevé la consommation de chaque conteneur avec <code>docker stats</code>, puis choisi chaque limite en anticipant son évolution :",
            "- une marge plus large pour ce qui grossit avec les données : bases, Loki, Prometheus",
            "- une marge aussi pour l'application de dev, qui installe ses dépendances au démarrage",
            "- 1 Go pour Keycloak, dont la machine virtuelle Java réserve déjà 512 Mo",
          ],
          traces: "<table><caption>Extrait du README du projet</caption><thead><tr><th scope=\"col\">Service</th><th scope=\"col\">Mesuré</th><th scope=\"col\">Limite RAM</th><th scope=\"col\">Limite CPU</th></tr></thead><tbody><tr><th scope=\"row\">Prometheus</th><td>37 Mo</td><td>256 Mo</td><td>0,30</td></tr><tr><th scope=\"row\">Loki</th><td>42 Mo</td><td>256 Mo</td><td>0,50</td></tr><tr><th scope=\"row\">Grafana</th><td>313 Mo</td><td>512 Mo</td><td>0,50</td></tr><tr><th scope=\"row\">MongoDB (prod)</th><td>176 Mo</td><td>512 Mo</td><td>0,50</td></tr><tr><th scope=\"row\">Keycloak</th><td>350 Mo</td><td>1 Go</td><td>1,0</td></tr></tbody></table>",
          acquis: [
            "Mesurer la consommation d'un conteneur",
            "Anticiper l'évolution de cette consommation selon le rôle du service",
            "Calculer le pire cas pour l'ensemble de la machine",
          ],
          analyse: "Une mesure prise au démarrage ne suffit pas pour choisir une limite. Prometheus consomme 37 Mo quand on le lance, mais il stocke des mesures en continu et va donc grossir. Nous avons aussi calculé le total si tous les conteneurs atteignent leur limite. On arrive à environ 5,3 Go, ce qui tient sur une machine de 8 Go.",
        },
        {
          code: "AC32.02",
          titre: "Profiler, analyser et justifier le comportement d'un code existant",
          activites: [
            "Dans le cadre de la SAÉ Exige, nous avons analysé le calcul d'une période de jeu pendant le sprint 0. L'objectif était de savoir si l'application donnait les mêmes résultats que le jeu d'origine.",
            "En complément, pendant mon stage à l'IMAG, j'ai analysé l'ancien module de gestion des séminaires avant de le refaire.",
          ],
          actions: [
            "<strong>Pour Exige</strong>, nous avons rejoué la première période des exemples du jeu d'origine avec six équipes, puis comparé les montants. Aucune équipe n'avait le bon résultat. Nous avons ensuite cherché dans le code la cause de chaque écart.",
            "Par exemple, la capacité de production des salariés était environ 54 fois trop grande à cause d'une parenthèse mal placée. Le code calculait <code>IS - 50/250</code> au lieu de <code>(IS - 50)/250</code>.",
            "<strong>À l'IMAG</strong>, j'ai étudié le code et la base de données avant la refonte. Le code métier était mélangé à l'affichage, et environ 40 % des colonnes n'avaient plus d'usage connu.",
          ],
          traces: "<table><caption>Résultat de la période 1, en francs (compte rendu du sprint 0). L'équipe 5 n'est pas comparable, car la version web ne permet pas de saisir son emprunt.</caption><thead><tr><th scope=\"col\">Équipe</th><th scope=\"col\">Version web</th><th scope=\"col\">Jeu d'origine</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>−1 038 508</td><td>1 057 680</td></tr><tr><th scope=\"row\">2</th><td>−1 075 958</td><td>−87 669</td></tr><tr><th scope=\"row\">3</th><td>−1 919 230</td><td>161 194</td></tr><tr><th scope=\"row\">4</th><td>−825 182</td><td>−50 076</td></tr><tr><th scope=\"row\">6</th><td>−1 440 684</td><td>−44 315</td></tr></tbody></table>",
          acquis: [
            "Comparer les résultats d'un programme à une référence",
            "Remonter d'un résultat faux à la ligne de code qui le cause",
            "Analyser un code et une base de données avant une refonte",
          ],
          analyse: "J'ai appris à lire du code en partant du résultat attendu. Quand un montant était faux, nous savions quelle partie du calcul regarder. Nous avons travaillé sur l'exactitude des calculs et nous n'avons pas mesuré leur vitesse.",
        },
        {
          code: "AC32.03",
          titre: "Choisir et utiliser des bibliothèques et méthodes dédiées au domaine d'application (imagerie, immersion, intelligence artificielle, jeux vidéos, parallélisme, calcul formel...)",
          activites: "Dans un TP de mathématiques en Python sur les transformations affines, j'ai utilisé NumPy pour le calcul matriciel et Matplotlib pour l'affichage. Le TP fait partie du domaine de l'imagerie, car il sert à déplacer, tourner, agrandir et projeter des dessins.",
          actions: [
            "Un dessin est une matrice de points, et chaque transformation est une autre matrice. J'ai programmé :",
            "- la translation, la rotation et l'homothétie d'une maison en deux dimensions",
            "- la projection d'un cube en trois dimensions sur un écran, vue depuis un point choisi",
            "Une rotation autour d'un point quelconque se fait en trois étapes : ramener ce point à l'origine, tourner, puis revenir. Avec NumPy, cela s'écrit en une ligne : <code>T2 @ ro @ T1 @ MH</code>.",
          ],
          traces: "Le cube après une translation et une rotation, projeté sur l'écran. Il est tracé d'un seul trait, ce qui explique les diagonales.",
          image: {
            src: "/assets/img/but3-c2-ac3.webp",
            largeur: 559,
            hauteur: 413,
            etroite: true,
            alt: "Cube en perspective tracé avec Matplotlib à partir de la matrice de ses sommets projetés.",
            legende: "Résultat de la projection, affiché par Matplotlib",
          },
          acquis: [
            "Utiliser NumPy pour calculer avec des matrices",
            "Afficher une figure avec Matplotlib",
            "Programmer des transformations en deux et trois dimensions",
          ],
          analyse: "Ce TP m'a permis de comprendre l'intérêt d'une bibliothèque adaptée au domaine. Avec les coordonnées homogènes, toutes les transformations s'écrivent comme des produits de matrices, avec une division en plus pour la perspective. Comme NumPy sait multiplier des matrices, je n'ai pas eu à écrire de boucle pour parcourir les points.",
        },
      ],
      ce: [
        {
          code: "CE2.01",
          titre: "En formalisant et modélisant des situations complexes",
          activites: "Dans le TP de mathématiques en Python, j'ai représenté un objet en trois dimensions par des matrices.",
          traces: "La projection du cube dans l'AC32.03.",
          analyse: "Il faut passer d'un cube en trois dimensions à un dessin sur un écran plat. J'ai modélisé ce passage par un produit de matrices, puis par une division qui donne l'effet de perspective.",
        },
        {
          code: "CE2.02",
          titre: "En recensant les algorithmes et les structures de données usuels",
          activites: "Dans la SAÉ Exige et dans le TP de mathématiques, j'ai rencontré deux façons de ranger des données.",
          traces: "Le compte rendu du sprint 0 et le TP présenté dans l'AC32.03.",
          analyse: [
            "Dans Exige, le code va chercher la deuxième usine de la liste sans vérifier qu'elle existe. Si l'entreprise n'a qu'une usine, le calcul s'arrête sur une erreur. Il faudrait parcourir la liste ou vérifier que l'élément existe.",
            "Dans le TP, les points sont rangés dans une matrice, une colonne par point. C'est pratique ici, car on peut tous les transformer en un seul calcul.",
          ],
        },
        {
          code: "CE2.03",
          titre: "En s'appuyant sur des schémas de raisonnement",
          activites: "Dans la SAÉ Exige, nous avons cherché pourquoi les résultats étaient différents de ceux du jeu d'origine.",
          traces: "Le compte rendu du sprint 0.",
          analyse: "Pour expliquer un écart, nous partions du montant attendu, nous cherchions quelle étape du calcul s'en éloignait, puis nous vérifiions l'hypothèse sur un exemple chiffré.",
        },
        {
          code: "CE2.04",
          titre: "En justifiant les choix et validant les résultats",
          activites: "Dans le projet Docker de la ressource Virtualisation, nous avons choisi les limites de chaque conteneur.",
          traces: "Le tableau de l'AC32.01.",
          analyse: "Chaque limite de mémoire est justifiée par une mesure et par ce que fait le service. Le total a été vérifié par rapport à une machine de 8 Go.",
        },
      ],
    },
    {
      numero: 6,
      titre: "Collaborer",
      domaine: "Niveau 3 : manager une équipe informatique",
      ac: [
        {
          code: "AC36.01",
          titre: "Organiser et partager une veille technologique et informationnelle",
          activites: "Dans le cours de Communication du semestre 5, nous avons mis en place une veille informationnelle et nous l'avons partagée sur le forum de la classe. Mon thème était l'impact de l'IA sur notre cerveau et notre comportement.",
          actions: [
            "J'ai suivi l'actualité avec Inoreader sur mon téléphone, en classant les articles par étiquettes comme « IA » ou « Brain Cognitive ». J'ai ensuite partagé trois articles sur le forum de la classe, avec un résumé et la source.",
            "J'ai aussi commenté les publications des autres, par exemple sur l'usage de l'IA dans les studios de jeux vidéo et sur les nouveautés du CSS.",
          ],
          traces: [
            "Les trois articles que j'ai partagés :",
            "- <a href=\"https://theconversation.com/mon-copain-ia-etait-charmant-cest-bien-ca-le-probleme-288577\">Mon copain IA était charmant, c'est bien ça le problème</a>, sur la dépendance affective",
            "- <a href=\"https://theconversation.com/les-chatbots-bases-sur-lia-nuisent-a-lapprentissage-des-adolescents-et-le-canada-doit-agir-294538\">Les chatbots basés sur l'IA nuisent à l'apprentissage des adolescents</a>, sur la réussite scolaire",
            "- <a href=\"https://theconversation.com/les-souvenirs-a-lere-de-lia-ce-que-nous-perdons-a-confier-nos-vies-aux-machines-296374\">Les souvenirs à l'ère de l'IA</a>, sur la mémoire et le droit d'oublier",
          ],
          acquis: [
            "Organiser une veille avec un outil et des étiquettes",
            "Évaluer la fiabilité d'une source",
            "Présenter une actualité et réagir à celles des autres",
          ],
          analyse: [
            "Mes trois articles viennent de The Conversation. J'ai confiance dans ce site parce que les articles sont écrits par des chercheurs et citent leurs sources. Je n'avais pas prévu de n'utiliser que lui, mais c'est là que j'ai trouvé les articles les plus cohérents avec mon sujet. Pour une prochaine veille, je pourrais varier les sources.",
            "Cette veille me concerne aussi en tant que développeuse. Si l'IA écrit une partie du code, je dois être capable de le vérifier. Je veux donc consolider mes bases en architecture, en débogage et en sécurité, et garder un esprit critique.",
          ],
        },
        {
          code: "AC36.02",
          titre: "Identifier les enjeux de l'économie de l'innovation numérique",
          activites: "Dans le cours d'Économie durable et numérique, nous avons préparé à quatre un exposé sur la consommation d'eau des data centers. L'objectif était d'expliquer pourquoi les data centers ont besoin d'eau, et les problèmes que cela pose.",
          actions: [
            "J'ai préparé et présenté la deuxième partie, l'état des lieux dans le monde. J'y ai parlé de plusieurs enjeux :",
            "- le partage de l'eau : un data center sur quatre est installé dans une région qui en manque une partie de l'année, et 41 % puisent dans la même eau que les habitants",
            "- la transparence : à The Dalles, dans l'Oregon, il a fallu treize mois de procès pour savoir que Google utilisait plus d'un quart de l'eau de la ville",
            "- le coût de la contestation : aux États-Unis, l'opposition locale a bloqué ou retardé 130 milliards de dollars de projets au premier trimestre 2026",
          ],
          traces: "Ma partie correspond aux diapositives 4 à 8 de l'exposé. Voici la première.",
          image: {
            src: "/assets/img/but3-c6-ac2.webp",
            largeur: 1200,
            hauteur: 675,
            alt: "Diapositive « Une consommation qui grimpe… là où l'eau manque déjà ». Quatre chiffres : 560 milliards de litres consommés par les data centers en 2023, 25 % des data centers en zone de manque d'eau, deux tiers des nouveaux sites en zone de fort stress hydrique, 41 % qui puisent dans les mêmes réserves que les habitants.",
            legende: "La première diapositive de ma partie",
          },
          acquis: [
            "Identifier les acteurs concernés par une innovation et leurs intérêts",
            "Relier un choix technique à ses conséquences économiques",
            "Chercher et présenter des chiffres sourcés",
          ],
          analyse: "Cet exposé m'a permis de comprendre que les data centers ont aussi un coût pour les habitants. Les entreprises promettent des investissements, mais peu d'emplois, à peine une cinquantaine en Uruguay. Le manque d'eau est aussi un risque économique pour elles, car un projet contesté peut être retardé ou modifié. En Uruguay et au Chili, Google est passé au refroidissement à l'air après des manifestations et des actions en justice.",
        },
        {
          code: "AC36.03",
          titre: "Guider la conduite du changement informatique au sein d'une organisation",
          activites: "Pendant mon stage à l'IMAG, un laboratoire de mathématiques, j'ai refait l'outil avec lequel le personnel gère ses séminaires. L'objectif était de remplacer l'ancien module sans bloquer ceux qui s'en servent.",
          actions: [
            "J'ai développé seule, mais l'outil change les habitudes de plusieurs personnes : les responsables de séminaires et les administrateurs. Pour préparer ce changement :",
            "- j'ai écrit un cahier des charges à partir de besoins donnés à l'oral, pour que l'on soit d'accord sur ce qui allait changer",
            "- je faisais le point avec mon maître de stage environ deux fois par semaine",
            "- je lui ai expliqué mon travail et montré ce que j'avais utilisé, car il connaissait déjà bien le site",
            "- j'ai adapté une partie du site vitrine WordPress à la nouvelle base de données, pour que ses pages continuent de fonctionner après la migration",
          ],
          traces: "L'<a href=\"/projets/imag/\">étude de cas du stage</a> détaille le contexte et les choix techniques.",
          acquis: [
            "Mettre par écrit des besoins donnés à l'oral",
            "Présenter ses choix techniques à la personne qui connaît l'existant",
            "Prévoir les effets d'un changement sur les autres outils",
          ],
          analyse: "L'application n'autorise qu'un seul responsable par séminaire, alors que certains sont organisés à plusieurs. Je m'en suis rendu compte après coup. J'aurais dû faire valider cette règle dès le début. La prochaine fois, je vérifierai plus tôt que j'ai bien compris comment les utilisateurs travaillent.",
        },
        {
          code: "AC36.04",
          titre: "Accompagner le management de projet informatique",
          activites: [
            "Dans le cadre de la SAÉ Exige, nous avons préparé le pilotage du projet pendant le sprint 0.",
            "Dans le cours de Communication du semestre 5, nous avons étudié la conduite de réunion. La mise en situation en groupe, une réunion de crise, a lieu après le rendu de ce portfolio.",
          ],
          actions: [
            "<strong>Pour Exige</strong>, nous avons écrit un product backlog qui compare deux scénarios : reprendre l'existant ou repartir de zéro. Chaque tâche a une priorité, une estimation en points et un critère d'acceptation, qui dit comment vérifier qu'elle est terminée.",
            "<strong>Le cours de Communication</strong> porte sur la préparation et l'animation d'une réunion : fixer un objectif, répartir la parole, reformuler, faire des synthèses, puis conclure par des décisions. Il aborde aussi l'effet de groupe, quand chacun se range à l'avis général sans oser exprimer un doute.",
            "<strong>La réunion de crise</strong> porte sur Isahit, une plateforme qui fait annoter des données pour l'IA par des travailleurs africains. L'entreprise répond aux critiques de la presse, des syndicats et des associations. Chaque groupe défend un rôle à partir de sources fiables. La réunion se termine par un vote et des recommandations.",
          ],
          traces: [
            "Pour la réunion de crise, chaque groupe rend avant la séance une synthèse d'une page, ses sources, cinq arguments, trois contre-arguments et deux propositions de solution.",
            "Ci-dessous, un extrait du product backlog d'Exige : quatre tâches sur les 28 du scénario de reprise.",
          ],
          image: {
            src: "/assets/img/but3-c6-ac4.webp",
            largeur: 1400,
            hauteur: 523,
            alt: "Backlog de reprise de l'existant, 28 items et 157 points. Quatre lignes, R5 à R8, avec leur épopée, leur priorité Must ou Should, leurs points et leur critère d'acceptation. Exemple : monter en Symfony 7.4, Should, 3 points, aucune dépréciation bloquante pour Symfony 8.",
            legende: "Extrait du product backlog d'Exige, lignes R5 à R8",
          },
          acquis: [
            "Préparer une décision de projet avec un backlog estimé",
            "Connaître les étapes d'une réunion, de la préparation au compte rendu",
            "Reconnaître l'effet de groupe et savoir comment l'éviter",
          ],
          analyse: "Dans un projet informatique, beaucoup de décisions se prennent en réunion, par exemple pendant une revue de sprint. Le cours m'a donné deux idées pour éviter l'effet de groupe. On peut demander à chacun d'écrire son avis avant le débat, ou charger une personne de critiquer la proposition.",
        },
      ],
      ce: [
        {
          code: "CE6.01",
          titre: "En inscrivant sa démarche au sein d'une équipe pluridisciplinaire",
          activites: "Pendant mon stage à l'IMAG, j'ai travaillé avec mon maître de stage, qui est administrateur système. Nous n'avions pas le même métier.",
          traces: "Partie 1 de mon rapport de stage.",
          analyse: [
            "Mon maître de stage me donnait les accès aux serveurs et m'expliquait les besoins du laboratoire. De mon côté, j'apportais mes connaissances en développement, comme l'architecture MVC et les principes SOLID.",
            "Tout au long du stage, je lui ai expliqué mon travail et mes choix. Cela m'a appris à présenter une notion de développement à quelqu'un dont ce n'est pas la spécialité.",
          ],
        },
        {
          code: "CE6.02",
          titre: "En accompagnant la mise en œuvre des évolutions informatiques",
          activites: "Pendant mon stage à l'IMAG, la nouvelle base de données avait un effet sur un autre site.",
          traces: "Partie 4.3 de mon rapport de stage.",
          analyse: "Sans modification, certaines pages du site vitrine, comme le calendrier et l'annuaire, n'auraient plus fonctionné avec la nouvelle base de données. J'ai donc repris une partie de leur code.",
        },
        {
          code: "CE6.03",
          titre: "En veillant au respect des contraintes juridiques",
          activites: "Pendant mon stage à l'IMAG, l'outil utilisait les données personnelles de ses utilisateurs.",
          traces: "Partie 2.4 de mon rapport de stage.",
          analyse: "L'outil manipule des données personnelles. Aucun mot de passe n'est stocké, puisque la connexion passe par le service de l'université, et les données sont limitées au nécessaire, comme le demande le RGPD. La partie publique doit aussi respecter le RGAA, le référentiel d'accessibilité.",
        },
        {
          code: "CE6.04",
          titre: "En développant une communication efficace et collaborative",
          activites: "Pour l'exposé sur l'eau des data centers, nous avons présenté à quatre devant la classe.",
          traces: "La diapositive présentée dans l'AC36.02.",
          analyse: [
            "Chacun avait une partie de l'exposé, et il fallait que les quatre s'enchaînent bien. J'ai commencé la mienne en rappelant la partie précédente et je l'ai terminée par une question, « la France est-elle épargnée ? », pour lancer la suivante.",
            "J'ai choisi des chiffres faciles à retenir à l'oral. Par exemple, une vingtaine de questions posées à ChatGPT représente environ une bouteille d'eau d'un demi-litre. J'ai ensuite développé deux grands exemples, l'Amérique latine et les États-Unis.",
          ],
        },
      ],
    },
  ],
};
