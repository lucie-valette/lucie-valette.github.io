// Tout le contenu du site, en français et en anglais.
// Pour modifier un texte, c'est ici (ou dans src/etudes-de-cas/ pour le corps des études de cas).

export const site = {
  url: "https://lucie-valette.github.io",
  nom: "Lucie Valette",
  email: "lucievalette16@gmail.com",
  linkedin: "https://www.linkedin.com/in/lucie-valette-dev",
  github: "https://github.com/lucie-valette",
  depot: "https://github.com/lucie-valette/lucie-valette.github.io",
  cv: "/fichiers/CV_Lucie_Valette.pdf",
  photo: "/fichiers/photo.jpg",
};

// Adresse de chaque page dans les deux langues
export const routes = {
  accueil: { fr: "/", en: "/en/" },
  projets: { fr: "/projets/", en: "/en/projects/" },
  projetsProAcademiques: { fr: "/projets/professionnels-et-academiques/", en: "/en/projects/professional-and-academic/" },
  projetsPersonnels: { fr: "/projets/personnels/", en: "/en/projects/personal/" },
  parcours: { fr: "/parcours/", en: "/en/background/" },
  experiences: { fr: "/parcours/experiences/", en: "/en/background/experience/" },
  competences: { fr: "/parcours/competences/", en: "/en/background/skills/" },
  formations: { fr: "/parcours/formations/", en: "/en/background/education/" },
  horsEcran: { fr: "/parcours/hors-ecran/", en: "/en/background/away/" },
  but2: { fr: "/portfolio-apprentissage/but-2/", en: "/en/learning-portfolio/but-2/" },
  but3: { fr: "/portfolio-apprentissage/but-3/", en: "/en/learning-portfolio/but-3/" },
  contact: { fr: "/contact/", en: "/en/contact/" },
  mentions: { fr: "/mentions-legales/", en: "/en/legal-notice/" },
};

export const routeProjet = (slug, lang) =>
  lang === "fr" ? `/projets/${slug}/` : `/en/projects/${slug}/`;

// Pages du sous-menu « Projets », dans l'ordre. Chaque projet indique la sienne avec « categorie ».
export const categoriesProjets = ["projetsProAcademiques", "projetsPersonnels"];

// Pages du sous-menu « Parcours », dans l'ordre
export const sousParcours = ["experiences", "competences", "formations", "horsEcran"];

// Pages du sous-menu « Portfolio d'apprentissage », dans l'ordre. Leurs textes sont dans src/apprentissage/.
// Un brouillon n'est ni publié ni dans le menu. Pour le voir en local : node construire.mjs --brouillons
// Pour publier une page, passer « brouillon » à false.
export const pagesApprentissage = { but2: { brouillon: false }, but3: { brouillon: true } };
export const sousApprentissage = Object.keys(pagesApprentissage).filter(
  (cle) => !pagesApprentissage[cle].brouillon || process.argv.includes("--brouillons")
);

// Textes de l'interface
export const ui = {
  fr: {
    locale: "fr_FR",
    evitement: "Aller au contenu",
    menu: "Menu",
    menuPrincipal: "Navigation principale",
    langue: "Langue du site",
    langueActuelle: "FR",
    langueAutre: "EN",
    langueAutreLibelle: "English version",
    nav: { accueil: "Accueil", projets: "Projets", parcours: "Parcours", apprentissage: "Portfolio d'apprentissage", contact: "Contact" },
    cv: "CV",
    cvLong: "Télécharger mon CV",
    cvPdf: "CV (PDF)",
    voirProjets: "Voir mes projets",
    tousProjets: "Tous les projets",
    lireEtude: "Lire l'étude de cas",
    retourProjets: "Tous les projets",
    precedent: "Projet précédent",
    suivant: "Projet suivant",
    enBref: "En bref",
    copier: "Copier l'adresse",
    copie: "Adresse copiée.",
    copieEchec: "La copie n'a pas fonctionné, sélectionnez l'adresse à la main.",
    mentions: "Mentions légales",
    codeSource: "Code source",
    piedTitre: "Développeuse web full-stack, en route vers le DevOps.",
    piedNav: "Pages",
    piedLiens: "Ailleurs",
    technos: "Technologies",
    defiler: "Défiler",
  },
  en: {
    locale: "en_GB",
    evitement: "Skip to content",
    menu: "Menu",
    menuPrincipal: "Main navigation",
    langue: "Site language",
    langueActuelle: "EN",
    langueAutre: "FR",
    langueAutreLibelle: "version française",
    nav: { accueil: "Home", projets: "Projects", parcours: "Background", apprentissage: "Learning portfolio", contact: "Contact" },
    cv: "CV",
    cvLong: "Download my CV",
    cvPdf: "CV (PDF, in French)",
    voirProjets: "See my projects",
    tousProjets: "All projects",
    lireEtude: "Read the case study",
    retourProjets: "All projects",
    precedent: "Previous project",
    suivant: "Next project",
    enBref: "At a glance",
    copier: "Copy address",
    copie: "Address copied.",
    copieEchec: "Copying didn't work, please select the address by hand.",
    mentions: "Legal notice",
    codeSource: "Source code",
    piedTitre: "Full-stack web developer, heading towards DevOps.",
    piedNav: "Pages",
    piedLiens: "Elsewhere",
    technos: "Technologies",
    defiler: "Scroll",
  },
};

// ---------- Accueil ----------

export const accueil = {
  fr: {
    titre: "Lucie Valette, développeuse web full-stack en recherche d'alternance",
    description:
      "Étudiante en 3e année de BUT Informatique à Montpellier, je cherche une alternance en développement web avec une ouverture vers le DevOps. Stage à l'IMAG, Nuit de l'Info, projets PHP et Vue.js.",
    statut: "Disponible dès maintenant pour une alternance",
    role: "Développeuse web en 3<sup>e</sup> année de BUT Informatique, je me dirige vers le <em>DevOps</em>.",
    intro:
      "J'ai fait seize ans de danse classique et contemporaine. On y répète un enchaînement jusqu'à ce qu'il tourne sans faute. J'ai retrouvé la même exigence dans les pipelines, et c'est là que je veux progresser.",
    photoAlt: "Photo de Lucie Valette",
    faits: [
      { titre: "Rythme", texte: "2 semaines en entreprise, 2 semaines à l'IUT" },
      { titre: "Durée", texte: "La fin du BUT, puis 3 ans en école d'ingénieurs" },
      { titre: "Lieux", texte: "Montpellier, Arles ou Avignon" },
      { titre: "Objectif", texte: "Développement web, puis DevOps" },
      { titre: "Langues", texte: "Français natif, anglais B2" },
    ],
    projetsSurtitre: "Projets",
    projetsTitre: "Ce sur quoi j'ai travaillé",
    projetsIntro: "Voici les deux plus récents. Les autres sont sur la page Projets, et chacun a son étude de cas.",
    stackSurtitre: "Outils",
    stackTitre: "Ce que j'utilise",
    appelTitre: "Vous cherchez une alternante en développement web ?",
    appelTexte: "Je souhaite continuer mon alternance après le BUT, pendant mes trois années d'école d'ingénieurs. Je peux commencer tout de suite. Le plus simple pour me joindre, c'est l'e-mail.",
    appelBouton: "Me contacter",
  },
  en: {
    titre: "Lucie Valette, full-stack web developer looking for a work-study position",
    description:
      "Third-year computer science student (BUT Informatique) in Montpellier, France, looking for a work-study position in web development, moving towards DevOps.",
    statut: "Available now for a work-study position",
    role: "Web developer in the third year of a computer science degree, heading towards <em>DevOps</em>.",
    intro:
      "I danced ballet and contemporary for sixteen years. You repeat a sequence until it runs without a mistake. I found the same high standards in pipelines, and that is where I want to improve.",
    photoAlt: "Photo of Lucie Valette",
    faits: [
      { titre: "Schedule", texte: "2 weeks at work, 2 weeks at university" },
      { titre: "Duration", texte: "The end of my BUT, then 3 years of engineering school" },
      { titre: "Location", texte: "Montpellier, Arles or Avignon (France)" },
      { titre: "Goal", texte: "Web development, then DevOps" },
      { titre: "Languages", texte: "French (native), English (B2)" },
    ],
    projetsSurtitre: "Projects",
    projetsTitre: "What I've worked on",
    projetsIntro: "Here are the two most recent ones. The others are on the Projects page, and each one has its own case study.",
    stackSurtitre: "Tools",
    stackTitre: "What I use",
    appelTitre: "Looking for a work-study web developer?",
    appelTexte: "I want to continue my work-study after the BUT, through three years of engineering school. I can start now. Email is the easiest way to reach me.",
    appelBouton: "Get in touch",
  },
};

export const stack = [
  "PHP", "JavaScript", "Vue.js", "Alpine.js", "Tailwind CSS", "Flight PHP", "Symfony",
  "MySQL", "PostgreSQL", "MariaDB", "Docker", "Docker Compose", "GitLab CI",
  "GitHub Actions", "Git", "Linux", "PHPUnit", "Java", "Python", "C++",
];

// ---------- Projets ----------

export const projets = [
  {
    slug: "vigie",
    categorie: "projetsPersonnels",
    image: { src: "/assets/img/vigie-statut.webp", largeur: 1400, hauteur: 875, ajuste: "cover" },
    tags: ["Python", "pytest", "GitHub Actions", "GitHub Pages"],
    fr: {
      type: "Projet personnel",
      date: "décembre 2026",
      titre: "Vigie : savoir si les sites étudiants sont en panne",
      titreCourt: "Vigie, l'état des sites étudiants",
      titrePage: "Vigie : savoir si les sites étudiants sont en panne | Lucie Valette",
      description:
        "Étude de cas de Vigie, mon projet personnel : un script Python lancé par GitHub Actions vérifie Moodle, l'ENT et le GitLab de l'IUT, et une page publique affiche le résultat.",
      chapo:
        "« Moodle est en panne, ou c'est juste chez moi ? » Un script vérifie les sites que les étudiants utilisent, et une page donne la réponse.",
      resume:
        "Un script Python visite Moodle, l'ENT et le GitLab de l'IUT, puis note s'ils répondent et en combien de temps. GitHub Actions le lance quatre fois par jour et publie le résultat sur une page de statut. La première version est en ligne.",
      points: [],
      role: "Projet mené seule",
      meta: [
        ["Cadre", "Projet personnel, version 1 terminée"],
        ["Mon rôle", "Script, tests et pipelines, seule sur le projet"],
        ["Technologies", "Python, requests, pytest, GitHub Actions, GitHub Pages"],
        ["Site", `<a href="https://lucie-valette.github.io/vigie/">Voir Vigie</a>`],
        ["Code", `<a href="https://github.com/lucie-valette/vigie">Dépôt GitHub</a>`],
      ],
    },
    en: {
      type: "Personal project",
      date: "December 2026",
      titre: "Vigie: checking whether student websites are down",
      titreCourt: "Vigie, a status page for student websites",
      titrePage: "Vigie: checking whether student websites are down | Lucie Valette",
      description:
        "Case study of Vigie, my personal project: a Python script run by GitHub Actions checks the websites students use at the IUT de Montpellier, and a public page shows the result.",
      chapo:
        "“Is Moodle down, or is it just me?” A script checks the websites students use, and a page gives the answer.",
      resume:
        "A Python script visits Moodle, the student portal and the IUT's GitLab, then records whether they respond and how fast. GitHub Actions runs it four times a day and publishes the result on a status page. The first version is online.",
      points: [],
      role: "Solo project",
      meta: [
        ["Setting", "Personal project, version 1 complete"],
        ["My role", "Script, tests and pipelines, working alone"],
        ["Technologies", "Python, requests, pytest, GitHub Actions, GitHub Pages"],
        ["Website", `<a href="https://lucie-valette.github.io/vigie/">See Vigie</a> (in French)`],
        ["Code", `<a href="https://github.com/lucie-valette/vigie">GitHub repository</a>`],
      ],
    },
  },
  {
    slug: "nuit-de-l-info-2026",
    categorie: "projetsProAcademiques",
    image: { src: "/assets/img/ndi2026-cockpit.webp", largeur: 1400, hauteur: 792, ajuste: "cover" },
    tags: ["TypeScript", "Three.js", "PHP", "GitHub Actions"],
    fr: {
      type: "Compétition nationale",
      date: "décembre 2026",
      titre: "Nuit de l'Info 2026 : un cockpit pour un explorateur isolé",
      titreCourt: "Nuit de l'Info 2026",
      titrePage: "Nuit de l'Info 2026 : un cockpit pour un explorateur isolé | Lucie Valette",
      description:
        "Ma participation à la Nuit de l'Info 2026 : Namib 121, une application web qui assiste un explorateur seul dans le désert. J'ai travaillé sur la conception fonctionnelle.",
      chapo:
        "Une nuit, une équipe de cinq, et une application qui aide un explorateur seul dans le désert à décider : partir, attendre ou rentrer ?",
      resume:
        "Une application web qui assiste un explorateur seul dans le désert du Namib, même quand il est épuisé. Ma plus grande partie était la conception fonctionnelle, c'est-à-dire les idées et le choix des fonctionnalités, et j'ai participé au développement.",
      points: [],
      role: "Conception fonctionnelle et participation au développement, équipe de 5",
      meta: [
        ["Événement", "Nuit de l'Info, compétition nationale qui dure une nuit"],
        ["Mon rôle", "Conception fonctionnelle et participation au développement, équipe de 5"],
        ["Technologies du projet", "TypeScript, Three.js, PHP, Vite, Vitest, GitHub Actions, SonarCloud"],
        ["Site", `<a href="https://webinfo.iutmontp.univ-montp2.fr/~paped/NuitInfo/">Namib 121</a>`],
      ],
    },
    en: {
      type: "National competition",
      date: "December 2026",
      titre: "Nuit de l'Info 2026: a cockpit for a lone explorer",
      titreCourt: "Nuit de l'Info 2026",
      titrePage: "Nuit de l'Info 2026: a cockpit for a lone explorer | Lucie Valette",
      description:
        "My part in the Nuit de l'Info 2026, a French overnight coding competition: Namib 121, a web application that assists an explorer alone in the desert. I worked on the functional design.",
      chapo:
        "One night, a team of five, and an application that helps an explorer alone in the desert decide: leave, wait or go back?",
      resume:
        "A web application that assists an explorer alone in the Namib desert, even when they are exhausted. The largest part of my work was the functional design, meaning the ideas and the choice of features, and I took part in the development.",
      points: [],
      role: "Functional design and participation in development, team of 5",
      meta: [
        ["Event", "Nuit de l'Info, a French national coding competition that lasts one night"],
        ["My role", "Functional design and participation in development, team of 5"],
        ["Project technologies", "TypeScript, Three.js, PHP, Vite, Vitest, GitHub Actions, SonarCloud"],
        ["Website", `<a href="https://webinfo.iutmontp.univ-montp2.fr/~paped/NuitInfo/">Namib 121</a> (in French)`],
      ],
    },
  },
  {
    slug: "docker-monitoring",
    categorie: "projetsProAcademiques",
    image: { src: "/assets/img/docker-logs-dev.webp", largeur: 1258, hauteur: 583, ajuste: "cover" },
    tags: ["Docker Compose", "Prometheus", "Grafana", "Traefik"],
    fr: {
      type: "Projet de cours",
      date: "septembre 2026",
      titre: "Déployer et surveiller une application avec Docker",
      titreCourt: "Docker et monitoring",
      titrePage: "Déployer et surveiller une application avec Docker | Lucie Valette",
      description:
        "Étude de cas d'un projet de cours de Virtualisation en BUT 3 : une application Node.js déployée avec Docker Compose derrière Traefik, avec ses logs et ses métriques. J'ai fait les stacks de logs et de monitoring.",
      chapo:
        "Une application en version dev et en version prod, et de quoi voir ce qui s'y passe : combien consomme chaque conteneur, et que disent les logs ?",
      resume:
        "Un projet de cours de Virtualisation, à cinq : faire tourner une application fournie avec Docker Compose, derrière Traefik, et suivre ses logs et sa consommation. J'ai fait les stacks de logs et de monitoring, avec Grafana et Prometheus.",
      points: [],
      role: "Stacks de logs et de monitoring, équipe de 5",
      meta: [
        ["Cadre", "Projet de cours de Virtualisation, BUT Informatique 3<sup>e</sup> année"],
        ["Mon rôle", "Stacks de logs et de monitoring, équipe de 5"],
        ["Technologies du projet", "Docker Compose, Traefik, Prometheus, cAdvisor, Grafana, Loki, Promtail, Keycloak, Node.js, MongoDB, PostgreSQL"],
        ["Accès", "Dépôt GitLab privé de l'IUT"],
      ],
    },
    en: {
      type: "Course project",
      date: "September 2026",
      titre: "Deploying and monitoring an application with Docker",
      titreCourt: "Docker and monitoring",
      titrePage: "Deploying and monitoring an application with Docker | Lucie Valette",
      description:
        "Case study of a third-year course project in Virtualisation: a Node.js application deployed with Docker Compose behind Traefik, with its logs and metrics. I built the logs and monitoring stacks.",
      chapo:
        "An application in a dev and a prod version, and a way to see what is going on: how much does each container use, and what do the logs say?",
      resume:
        "A course project in Virtualisation, in a team of five: running a provided application with Docker Compose, behind Traefik, and following its logs and resource usage. I built the logs and monitoring stacks, with Grafana and Prometheus.",
      points: [],
      role: "Logs and monitoring stacks, team of 5",
      meta: [
        ["Setting", "Course project in Virtualisation, third year of the BUT in Computer Science"],
        ["My role", "Logs and monitoring stacks, team of 5"],
        ["Project technologies", "Docker Compose, Traefik, Prometheus, cAdvisor, Grafana, Loki, Promtail, Keycloak, Node.js, MongoDB, PostgreSQL"],
        ["Access", "Private repository on the IUT's GitLab"],
      ],
    },
  },
  {
    slug: "imag",
    categorie: "projetsProAcademiques",
    image: { src: "/assets/img/imag-cas-utilisation.webp", largeur: 610, hauteur: 750, ajuste: "contain" },
    tags: ["PHP", "Flight PHP", "Alpine.js", "Tailwind CSS", "MariaDB", "CAS"],
    fr: {
      type: "Stage de BUT 2",
      date: "avril à juin 2026",
      titre: "Refonte de l'outil de gestion des séminaires de l'IMAG",
      titreCourt: "Outil de gestion des séminaires de l'IMAG",
      titrePage: "Refonte de l'outil de gestion des séminaires de l'IMAG | Lucie Valette",
      description:
        "Étude de cas de mon stage de BUT 2 à l'IMAG : reprise d'un module WordPress en PHP avec Flight PHP, Alpine.js et Tailwind CSS, connexion CAS, exports iCal et PDF.",
      chapo:
        "Un module vieillissant, greffé sur WordPress, que j'ai repris seule pour en faire un outil plus simple à maintenir et à utiliser.",
      resume:
        "Seule sur le projet, j'ai refait en PHP le module qui gère les séminaires du laboratoire. L'ancienne version tournait dans WordPress et mélangeait le code métier avec l'affichage.",
      points: [
        "Environ 40 % des colonnes de la base n'avaient plus d'usage : je les ai identifiées puis supprimées.",
        "Nouvelle architecture MVC avec Flight PHP, Alpine.js et Tailwind CSS, sans étape de build.",
        "Connexion par le CAS de l'université, suivi de l'état des séances, exports iCal et PDF.",
        "Livré sur un serveur de test de l'université, en vue d'une mise en production.",
      ],
      role: "Développeuse full-stack, seule",
      meta: [
        ["Organisme", "Institut Montpelliérain Alexander Grothendieck, Montpellier"],
        ["Mon rôle", "Développeuse full-stack, seule sur le projet, suivie par mon maître de stage"],
        ["Technologies", "PHP, Flight PHP, Alpine.js, Tailwind CSS, MariaDB, Apache, CAS"],
        ["Accès", "Réservé au personnel du laboratoire, pas de démo publique"],
      ],
    },
    en: {
      type: "Second-year internship",
      date: "April to June 2026",
      titre: "Rebuilding IMAG's seminar management tool",
      titreCourt: "IMAG's seminar management tool",
      titrePage: "Rebuilding IMAG's seminar management tool | Lucie Valette",
      description:
        "Case study of my internship at IMAG, a maths research lab in Montpellier: a WordPress module rebuilt in PHP with Flight PHP, Alpine.js and Tailwind CSS, CAS login, iCal and PDF exports.",
      chapo:
        "An ageing module bolted onto WordPress, which I took over on my own and turned into a tool that is easier to maintain and to use.",
      resume:
        "Working alone on the project, I rebuilt the lab's seminar management module in PHP. The old version ran inside WordPress and mixed business logic with display code.",
      points: [
        "About 40% of the database columns were no longer used. I traced them and removed them.",
        "New MVC architecture with Flight PHP, Alpine.js and Tailwind CSS, with no build step.",
        "Login through the university's CAS, session status tracking, iCal and PDF exports.",
        "Delivered on a university test server, ready to go into production.",
      ],
      role: "Full-stack developer, working alone",
      meta: [
        ["Organisation", "Institut Montpelliérain Alexander Grothendieck, Montpellier"],
        ["My role", "Full-stack developer, working alone, supervised by my internship tutor"],
        ["Technologies", "PHP, Flight PHP, Alpine.js, Tailwind CSS, MariaDB, Apache, CAS"],
        ["Access", "Lab staff only, so there is no public demo"],
      ],
    },
  },
  {
    slug: "nuit-de-l-info",
    categorie: "projetsProAcademiques",
    image: null,
    tags: ["Vue.js", "JavaScript", "Git"],
    fr: {
      type: "Compétition nationale",
      date: "décembre 2025",
      titre: "Nuit de l'Info 2025 : un escape game avec deux IA",
      titreCourt: "Nuit de l'Info 2025",
      titrePage: "Nuit de l'Info 2025 : un escape game avec deux IA | Lucie Valette",
      description:
        "Ma participation à la Nuit de l'Info 2025 : un site en Vue.js autour de la démarche NIRD, avec un escape game où le joueur sert d'intermédiaire entre deux IA.",
      chapo:
        "Une nuit, une équipe de cinq, et un jeu qui pose une question simple : avec quelle IA préférez-vous parler, et combien consomme-t-elle ?",
      resume:
        "Une nuit pour construire un site qui fasse connaître la démarche NIRD (numérique inclusif, responsable et durable). J'ai proposé de faire la page du jeu en Vue.js, j'ai posé la base du site et j'ai testé l'escape game.",
      points: [],
      role: "Développeuse, équipe de 5",
      meta: [
        ["Événement", "Nuit de l'Info, compétition nationale qui dure une nuit"],
        ["Mon rôle", "Développeuse, équipe de 5"],
        ["Technologies", "Vue.js, JavaScript, Git"],
        ["Site", `<a href="https://site-ndi-2025.fly.dev/">site-ndi-2025.fly.dev</a> (plus maintenu)`],
      ],
    },
    en: {
      type: "National competition",
      date: "December 2025",
      titre: "Nuit de l'Info 2025: an escape game with two AIs",
      titreCourt: "Nuit de l'Info 2025",
      titrePage: "Nuit de l'Info 2025: an escape game with two AIs | Lucie Valette",
      description:
        "My part in the Nuit de l'Info 2025, a French overnight coding competition: a Vue.js site about the NIRD initiative, with an escape game where the player relays messages between two AIs.",
      chapo:
        "One night, a team of five, and a game that asks a simple question: which AI did you prefer talking to, and how much energy does it use?",
      resume:
        "One night to build a website promoting NIRD, a French initiative for inclusive, responsible and sustainable digital tools in schools. I suggested building the game page in Vue.js, set up the base of the site and tested the escape game.",
      points: [],
      role: "Developer, team of 5",
      meta: [
        ["Event", "Nuit de l'Info, a French national coding competition that lasts one night"],
        ["My role", "Developer, team of 5"],
        ["Technologies", "Vue.js, JavaScript, Git"],
        ["Website", `<a href="https://site-ndi-2025.fly.dev/">site-ndi-2025.fly.dev</a> (no longer maintained, in French)`],
      ],
    },
  },
  {
    slug: "botup",
    categorie: "projetsProAcademiques",
    image: { src: "/assets/img/botup-question.webp", largeur: 1200, hauteur: 682, ajuste: "cover" },
    tags: ["PHP", "SQL", "JavaScript", "Tailwind CSS", "Scrum"],
    fr: {
      type: "Projet de BUT 2",
      date: "septembre à décembre 2025",
      titre: "BotUp, une plateforme de scrutins en ligne",
      titreCourt: "BotUp, plateforme de scrutins",
      titrePage: "BotUp, plateforme de scrutins en ligne | Lucie Valette",
      description:
        "Projet de BUT 2 en équipe de 4 : une plateforme de démocratie participative en PHP et SQL, développée en Scrum. J'étais Product Owner et développeuse.",
      chapo:
        "Un projet d'équipe en Scrum où j'avais deux casquettes : Product Owner face au client, et développeuse dans l'équipe.",
      resume:
        "Un organisateur pose une question, des équipes écrivent des propositions, puis tout le monde vote. En plus du code, je tenais le backlog et je fixais les priorités de chaque sprint avec notre client, un enseignant.",
      points: [],
      role: "Product Owner et développeuse, équipe de 4",
      meta: [
        ["Cadre", "SAÉ de BUT 2, IUT de Montpellier"],
        ["Mon rôle", "Product Owner et développeuse, équipe de 4"],
        ["Technologies", "PHP, SQL, JavaScript, Tailwind CSS"],
        ["Accès", "Plus en ligne : les bases de l'université sont effacées chaque année"],
      ],
    },
    en: {
      type: "Second-year project",
      date: "September to December 2025",
      titre: "BotUp, an online voting platform",
      titreCourt: "BotUp, an online voting platform",
      titrePage: "BotUp, an online voting platform | Lucie Valette",
      description:
        "Second-year team project: a participatory democracy platform in PHP and SQL, built with Scrum. I was the Product Owner and one of the developers.",
      chapo:
        "A Scrum team project where I had two hats: Product Owner facing the client, and developer within the team.",
      resume:
        "An organiser asks a question, teams write proposals, then everyone votes. Besides writing code, I kept the backlog and set the priorities of each sprint with our client, one of our teachers.",
      points: [],
      role: "Product Owner and developer, team of 4",
      meta: [
        ["Setting", "Second-year team project, IUT de Montpellier"],
        ["My role", "Product Owner and developer, team of 4"],
        ["Technologies", "PHP, SQL, JavaScript, Tailwind CSS"],
        ["Access", "Offline: the university wipes its databases every year"],
      ],
    },
  },
];

export const pageProjets = {
  fr: {
    titre: "Projets | Lucie Valette",
    description: "Mes projets en détail : Vigie, stage à l'IMAG, Nuit de l'Info 2025 et 2026, projet Docker et monitoring et BotUp, avec une étude de cas pour chacun.",
    surtitre: "Projets",
    h1: "Des projets concrets, racontés en détail",
    intro: "Pour chacun : le contexte, mes choix techniques, les problèmes rencontrés et ce que je ferais autrement.",
  },
  en: {
    titre: "Projects | Lucie Valette",
    description: "My projects in detail: Vigie, internship at IMAG, Nuit de l'Info 2025 and 2026, a Docker and monitoring project and BotUp, each with a case study.",
    surtitre: "Projects",
    h1: "Real projects, told in detail",
    intro: "For each one: the context, my technical choices, the problems I ran into and what I would do differently.",
  },
};

// Nom et présentation de chaque catégorie de projets (sous-menu, page Projets, page de la catégorie)
export const pagesCategories = {
  fr: {
    projetsProAcademiques: {
      nom: "Projets professionnels et académiques",
      intro: "Mon stage, mes projets de cours et la Nuit de l'Info.",
      description: "Les projets professionnels et académiques de Lucie Valette : stage à l'IMAG, Nuit de l'Info 2025 et 2026, projet Docker et monitoring et BotUp.",
    },
    projetsPersonnels: {
      nom: "Projets personnels",
      intro: "Ce que je construis de ma propre initiative, pour apprendre et pour répondre à un vrai besoin.",
      description: "Les projets personnels de Lucie Valette, dont Vigie, qui vérifie si les sites étudiants répondent.",
    },
  },
  en: {
    projetsProAcademiques: {
      nom: "Professional and academic projects",
      intro: "My internship, my course projects and the Nuit de l'Info.",
      description: "Lucie Valette's professional and academic projects: internship at IMAG, Nuit de l'Info 2025 and 2026, a Docker and monitoring project and BotUp.",
    },
    projetsPersonnels: {
      nom: "Personal projects",
      intro: "What I build on my own initiative, to learn and to meet a real need.",
      description: "Lucie Valette's personal projects, including Vigie, which checks whether student websites respond.",
    },
  },
};

// ---------- Parcours ----------

export const parcours = {
  fr: {
    titre: "Parcours | Lucie Valette",
    description: "Expériences, compétences et formations de Lucie Valette, étudiante en BUT Informatique à Montpellier.",
    surtitre: "Parcours",
    h1: "De la biologie au back-end, et bientôt au DevOps",
    intro: [
      "J'ai commencé par un an de génie biologique avant de passer à l'informatique. Le travail en laboratoire m'a laissé une habitude : vérifier deux fois avant de valider.",
      "C'est le back-end qui m'a fait rester, le moment où l'on décide comment ranger les données et comment l'application va tenir. Maintenant, j'ai envie de comprendre ce qui se passe après le code : le serveur, le déploiement, l'automatisation. C'est pour ça que je vise le DevOps, puis une école d'ingénieurs après le BUT.",
    ],
    experiences: "Expériences",
    competences: "Compétences",
    formations: "Formations",
    horsEcran: "En dehors de l'écran",
    horsEcranTexte:
      "J'ai fait seize ans de danse classique et contemporaine, dont une année en danse-études, et j'ai assuré pendant quatre mois le remplacement d'une professeure auprès d'enfants de 3 à 12 ans. J'écris aussi, et je lis beaucoup.",
    langues: "<strong>Langues :</strong> français (langue maternelle), anglais (niveau B2).",
    introFormations: "",
  },
  en: {
    titre: "Background | Lucie Valette",
    description: "Experience, skills and education of Lucie Valette, computer science student in Montpellier, France.",
    surtitre: "Background",
    h1: "From biology to back-end, and soon DevOps",
    intro: [
      "I started with a year of biological engineering before switching to computer science. Lab work left me with one habit: check twice before signing off.",
      "Back-end work is what made me stay, the part where you decide how data is stored and how the application will hold up. Now I want to understand what happens after the code: servers, deployment, automation. That's why I'm aiming for DevOps, and an engineering school after my degree.",
    ],
    experiences: "Experience",
    competences: "Skills",
    formations: "Education",
    horsEcran: "Away from the screen",
    horsEcranTexte:
      "I danced ballet and contemporary for sixteen years, including a year in a dance-study programme, and I spent four months covering for a teacher with children aged 3 to 12. I also write, and I read a lot.",
    langues: "<strong>Languages:</strong> French (native), English (B2).",
    introFormations:
      "The BUT (Bachelor Universitaire de Technologie) is a three-year French bachelor's degree with a strong practical focus.",
  },
};

// Présentation et description de chaque page du sous-menu « Parcours »
export const pagesParcours = {
  fr: {
    experiences: { texte: "Mon stage à l'IMAG, deux Nuits de l'Info, un projet Docker et BotUp.", description: "Les expériences de Lucie Valette : stage à l'IMAG, Nuit de l'Info 2025 et 2026, projet Docker et monitoring et projet BotUp." },
    competences: { texte: "Langages, web, bases de données, DevOps et méthodes.", description: "Les compétences de Lucie Valette : langages, web, bases de données, DevOps et méthodes." },
    formations: { texte: "BUT Informatique, BUT Génie biologique et baccalauréat.", description: "Les formations de Lucie Valette : BUT Informatique, BUT Génie biologique et baccalauréat." },
    horsEcran: { texte: "La danse, l'écriture et la lecture.", description: "Lucie Valette en dehors de l'écran : la danse, l'écriture et la lecture." },
  },
  en: {
    experiences: { texte: "My internship at IMAG, two Nuits de l'Info, a Docker project and BotUp.", description: "Lucie Valette's experience: internship at IMAG, Nuit de l'Info 2025 and 2026, a Docker and monitoring project and the BotUp project." },
    competences: { texte: "Languages, web, databases, DevOps and methods.", description: "Lucie Valette's skills: languages, web, databases, DevOps and methods." },
    formations: { texte: "BUT in Computer Science, BUT in Biological Engineering and baccalauréat.", description: "Lucie Valette's education: BUT in Computer Science, BUT in Biological Engineering and baccalauréat." },
    horsEcran: { texte: "Dance, writing and reading.", description: "Lucie Valette away from the screen: dance, writing and reading." },
  },
};

// Les anciens liens du type /parcours/#competences arrivent sur la bonne tuile
export const ancres = {
  fr: { experiences: "experiences", competences: "competences", formations: "formations", horsEcran: "hors-ecran" },
  en: { experiences: "experience", competences: "skills", formations: "education", horsEcran: "away" },
};

export const competences = {
  fr: [
    {
      titre: "Langages",
      tags: ["PHP", "JavaScript", "Java", "Python", "C", "C++", "SQL", "PL/SQL", "Bash", "Assembleur"],
      texte: "PHP tous les jours pendant le stage et sur BotUp. Java, C et C++ surtout en cours, C++ aussi pour mes projets de première année.",
    },
    {
      titre: "Web",
      tags: ["HTML", "CSS", "Tailwind CSS", "Alpine.js", "Vue.js", "Symfony", "Flight PHP"],
      texte: "Flight PHP et Alpine.js à l'IMAG, Vue.js à la Nuit de l'Info 2025. Ce site est généré par un petit script Node.js, sans dépendance.",
    },
    {
      titre: "Bases de données",
      tags: ["MySQL", "PostgreSQL", "Oracle"],
      texte: "Reprise et simplification d'un schéma existant pendant le stage, procédures stockées en PL/SQL sous Oracle.",
    },
    {
      titre: "DevOps et outils",
      vedette: true,
      tags: ["Git", "GitLab CI", "GitHub Actions", "Docker", "Docker Compose", "Linux", "PHPUnit", "Trello"],
      texte: "J'ai écrit des pipelines GitLab CI et monté avec Docker Compose un serveur web, une base de données et phpMyAdmin qui communiquent entre eux. Ce site est construit et publié par un workflow GitHub Actions. C'est la partie que je veux le plus développer en alternance.",
    },
    {
      titre: "Méthodes",
      tags: ["Scrum", "UML", "MVC", "SOLID", "RGPD", "RGAA"],
      texte: "Product Owner sur BotUp. Pendant le stage, j'ai rédigé le cahier des charges à partir de besoins donnés à l'oral et j'ai tenu compte du RGPD et du RGAA.",
    },
  ],
  en: [
    {
      titre: "Languages",
      tags: ["PHP", "JavaScript", "Java", "Python", "C", "C++", "SQL", "PL/SQL", "Bash", "Assembly"],
      texte: "PHP every day during the internship and on BotUp. Java, C and C++ mostly in class, and C++ for my first-year projects.",
    },
    {
      titre: "Web",
      tags: ["HTML", "CSS", "Tailwind CSS", "Alpine.js", "Vue.js", "Symfony", "Flight PHP"],
      texte: "Flight PHP and Alpine.js at IMAG, Vue.js at the Nuit de l'Info 2025. This site is generated by a small dependency-free Node.js script.",
    },
    {
      titre: "Databases",
      tags: ["MySQL", "PostgreSQL", "Oracle"],
      texte: "Reworked and simplified an existing schema during the internship, wrote stored procedures in PL/SQL on Oracle.",
    },
    {
      titre: "DevOps and tools",
      vedette: true,
      tags: ["Git", "GitLab CI", "GitHub Actions", "Docker", "Docker Compose", "Linux", "PHPUnit", "Trello"],
      texte: "I've written GitLab CI pipelines and used Docker Compose to run a web server, a database and phpMyAdmin that talk to each other. This site is built and published by a GitHub Actions workflow. This is the area I most want to grow in during my work-study.",
    },
    {
      titre: "Methods",
      tags: ["Scrum", "UML", "MVC", "SOLID", "GDPR", "RGAA (French accessibility standard)"],
      texte: "Product Owner on BotUp. During the internship I turned spoken requirements into written specifications and worked within GDPR and accessibility rules.",
    },
  ],
};

export const formations = {
  fr: [
    { date: "2026-2027", titre: "BUT Informatique, 3<sup>e</sup> année", lieu: "IUT de Montpellier", texte: "Parcours Réalisation d'applications : conception, développement, validation (RACDV).", actuelle: true },
    { date: "2025-2026", titre: "BUT Informatique, 2<sup>e</sup> année", lieu: "IUT de Montpellier", texte: "Parcours RACDV. Projet BotUp, Nuit de l'Info, puis stage à l'IMAG." },
    { date: "2024-2025", titre: "BUT Informatique, 1<sup>re</sup> année", lieu: "IUT d'Aix-Marseille, site d'Arles", texte: "Programme orienté imagerie. Projets : calcul d'itinéraire avec l'algorithme de Dijkstra (C++ et Qt), agenda en ligne de commande (C++)." },
    { date: "2023-2024", titre: "BUT Génie biologique, 1<sup>re</sup> année", lieu: "Université d'Avignon", texte: "Parcours Sciences de l'aliment et biotechnologie." },
    { date: "2023", titre: "Baccalauréat général, avec mention", lieu: "Lycée Alphonse Daudet, Tarascon", texte: "Spécialités mathématiques et SVT." },
  ],
  en: [
    { date: "2026-2027", titre: "BUT in Computer Science, third year", lieu: "IUT de Montpellier", texte: "Application design, development and testing track (RACDV).", actuelle: true },
    { date: "2025-2026", titre: "BUT in Computer Science, second year", lieu: "IUT de Montpellier", texte: "RACDV track. BotUp project, Nuit de l'Info, then the internship at IMAG." },
    { date: "2024-2025", titre: "BUT in Computer Science, first year", lieu: "IUT d'Aix-Marseille, Arles campus", texte: "Programme focused on imaging. Projects: route planning with Dijkstra's algorithm (C++ and Qt), a command-line diary (C++)." },
    { date: "2023-2024", titre: "BUT in Biological Engineering, first year", lieu: "Avignon University", texte: "Food science and biotechnology track." },
    { date: "2023", titre: "French baccalauréat, with honours", lieu: "Lycée Alphonse Daudet, Tarascon", texte: "Majors in mathematics and biology (SVT)." },
  ],
};

// ---------- Portfolio d'apprentissage ----------

// Libellés communs aux pages BUT 2 et BUT 3
export const apprentissage = {
  fr: {
    but2: "BUT 2",
    but3: "BUT 3",
    sommaire: "Sommaire",
    competence: "Compétence",
    ac: "Apprentissages critiques",
    ce: "Composantes essentielles",
    activites: "Activités",
    actions: "Actions réalisées",
    traces: "Traces",
    acquis: "Compétences développées",
    analyse: "Analyse",
    bilan: "Bilan",
    aCompleter: "À compléter",
  },
  en: {
    but2: "BUT 2",
    but3: "BUT 3",
    sommaire: "Contents",
    competence: "Skill",
    ac: "Critical learning outcomes (AC)",
    ce: "Essential components (CE)",
    activites: "Activities",
    actions: "What I did",
    traces: "Evidence",
    acquis: "Skills developed",
    analyse: "Analysis",
    bilan: "Outcome",
    aCompleter: "To be completed",
  },
};

// ---------- Contact ----------

export const contact = {
  fr: {
    titre: "Contact | Lucie Valette",
    description: "Contacter Lucie Valette pour une alternance en développement web à Montpellier, Arles ou Avignon.",
    surtitre: "Contact",
    h1: "Parlons de votre alternance",
    intro:
      "Je cherche une alternance en développement web, avec une ouverture vers le DevOps. Je ne la cherche pas seulement pour le BUT : je souhaite la continuer pendant mes trois années d'école d'ingénieurs. Je peux commencer tout de suite. Le plus simple pour me joindre, c'est l'e-mail.",
    details: [
      ["Disponibilité", "Dès maintenant"],
      ["Rythme", "2 semaines en entreprise, 2 semaines à l'IUT"],
      ["Durée", "La fin du BUT, puis 3 ans en école d'ingénieurs"],
      ["Lieux", "Montpellier, Arles ou Avignon"],
      ["Poste visé", "Développement web full-stack, ouverture DevOps"],
    ],
    detailsTitre: "L'essentiel",
    liensTitre: "Me trouver ailleurs",
    liens: { linkedin: "Mon parcours en ligne", github: "Mon code", cv: "La version PDF" },
  },
  en: {
    titre: "Contact | Lucie Valette",
    description: "Contact Lucie Valette about a work-study position in web development in Montpellier, Arles or Avignon (France).",
    surtitre: "Contact",
    h1: "Let's talk about your work-study position",
    intro:
      "I'm looking for a work-study position (alternance) in web development, with a view to DevOps. It is not only for my BUT: I want to continue it through three years of engineering school. I can start now. Email is the easiest way to reach me.",
    details: [
      ["Availability", "Now"],
      ["Schedule", "2 weeks at work, 2 weeks at university"],
      ["Duration", "The end of my BUT, then 3 years of engineering school"],
      ["Location", "Montpellier, Arles or Avignon (France)"],
      ["Role", "Full-stack web development, moving towards DevOps"],
    ],
    detailsTitre: "Key facts",
    liensTitre: "Elsewhere",
    liens: { linkedin: "My profile", github: "My code", cv: "PDF version, in French" },
  },
};

// ---------- Mentions légales ----------

export const mentions = {
  fr: {
    titre: "Mentions légales | Lucie Valette",
    description: "Mentions légales du site de Lucie Valette : éditrice, hébergeur, données personnelles et crédits.",
    h1: "Mentions légales",
    corps: `
<h2>Éditrice</h2>
<p>Ce site est édité par Lucie Valette, à titre personnel. Contact : <a href="mailto:lucievalette16@gmail.com">lucievalette16@gmail.com</a>.</p>

<h2>Hébergement</h2>
<p>Le site est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>

<h2>Données personnelles et cookies</h2>
<p>Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Les polices de caractères sont hébergées sur le site lui-même : la navigation n'envoie aucune requête à un service tiers.</p>
<p>En tant qu'hébergeur, GitHub peut enregistrer des données techniques de connexion, comme l'adresse IP, pour la sécurité du service. Voir la <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">déclaration de confidentialité de GitHub</a>.</p>

<h2>Accessibilité</h2>
<p>Le site est conçu pour respecter le niveau AA du RGAA et des WCAG : navigation au clavier, contrastes suffisants, textes alternatifs, animations désactivées si votre système le demande. Si un contenu vous pose problème, écrivez-moi et je le corrigerai.</p>

<h2>Crédits</h2>
<p>Textes et images : Lucie Valette. Polices Lora et Source Sans 3, distribuées sous <a href="/assets/fonts/OFL.txt">licence SIL Open Font License</a>.</p>`,
  },
  en: {
    titre: "Legal notice | Lucie Valette",
    description: "Legal notice for Lucie Valette's website: publisher, hosting, personal data and credits.",
    h1: "Legal notice",
    corps: `
<h2>Publisher</h2>
<p>This is the personal website of Lucie Valette. Contact: <a href="mailto:lucievalette16@gmail.com">lucievalette16@gmail.com</a>.</p>

<h2>Hosting</h2>
<p>The site is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.</p>

<h2>Personal data and cookies</h2>
<p>This site sets no cookies and uses no analytics. Fonts are served from the site itself, so browsing it sends no requests to third parties.</p>
<p>As the host, GitHub may log technical connection data, such as IP addresses, for security purposes. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>

<h2>Accessibility</h2>
<p>The site aims to meet WCAG level AA: keyboard navigation, sufficient contrast, text alternatives, and animations turned off if your system asks for it. If something doesn't work for you, email me and I'll fix it.</p>

<h2>Credits</h2>
<p>Text and images: Lucie Valette. Fonts: Lora and Source Sans 3, released under the <a href="/assets/fonts/OFL.txt">SIL Open Font License</a>.</p>`,
  },
};

// Intitulé de chaque projet dans la frise « Expériences » de la page Parcours
export const experiences = {
  fr: {
    "nuit-de-l-info-2026": { poste: "Nuit de l'Info 2026", lieu: "Conception fonctionnelle et participation au développement, équipe de 5" },
    "docker-monitoring": { poste: "Projet Docker et monitoring", lieu: "Stacks de logs et de monitoring, équipe de 5" },
    imag: { poste: "Développeuse web full-stack", lieu: "Institut Montpelliérain Alexander Grothendieck (IMAG), Montpellier" },
    "nuit-de-l-info": { poste: "Nuit de l'Info 2025", lieu: "Développeuse, équipe de 5" },
    botup: { poste: "BotUp, plateforme de scrutins en ligne", lieu: "Product Owner et développeuse, équipe de 4" },
  },
  en: {
    "nuit-de-l-info-2026": { poste: "Nuit de l'Info 2026", lieu: "Functional design and participation in development, team of 5" },
    "docker-monitoring": { poste: "Docker and monitoring project", lieu: "Logs and monitoring stacks, team of 5" },
    imag: { poste: "Full-stack web developer", lieu: "Institut Montpelliérain Alexander Grothendieck (IMAG), Montpellier" },
    "nuit-de-l-info": { poste: "Nuit de l'Info 2025", lieu: "Developer, team of 5" },
    botup: { poste: "BotUp, an online voting platform", lieu: "Product Owner and developer, team of 4" },
  },
};
