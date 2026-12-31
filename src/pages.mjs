// Contenu de chaque page. Chaque fonction renvoie le HTML complet d'une page dans une langue.

import { readFileSync } from "node:fs";
import {
  site, routes, routeProjet, categoriesProjets, sousParcours, pagesApprentissage, ui, accueil, stack, projets, pageProjets, pagesCategories,
  parcours, pagesParcours, ancres, competences, formations, experiences, apprentissage, contact, mentions,
} from "./donnees.mjs";
import { page, icones, tags, surtitre, apparition } from "./gabarits.mjs";

import but2Fr from "./apprentissage/but2.fr.mjs";
import but2En from "./apprentissage/but2.en.mjs";
import but3Fr from "./apprentissage/but3.fr.mjs";
import but3En from "./apprentissage/but3.en.mjs";

const autreLangue = (lang) => (lang === "fr" ? "en" : "fr");

// ---------- Composants propres aux projets ----------

// Le fil qui relie les projets : un trait décoratif, tracé en SVG et placé derrière le contenu.
// Page Projets : une boucle entre deux projets.
const filBoucle = `<svg class="fil fil--boucle" viewBox="0 0 1000 86" fill="none" aria-hidden="true" focusable="false" ${apparition()}>
          <path pathLength="1" d="M260 -200 V0 C260 60 400 48 470 46 C525 44 545 12 515 8 C485 6 480 44 535 46 C620 50 740 30 740 86 V300"/>
        </svg>`;

// Accueil : le fil traverse les deux cartes, puis descend jusqu'au bouton « Tous les projets ».
const filCartes = `<svg class="fil fil--cartes" viewBox="0 0 1200 1000" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false" ${apparition()}>
          <path d="M-120 300 C100 260 400 360 600 320 C800 280 1000 320 1180 320 C1260 320 1260 965 1160 965 C1050 965 960 972 880 974 C815 976 815 935 846 935 C878 935 876 976 810 974 C740 972 680 965 600 965"/>
        </svg>`;

function couverture(p, { chargement = "lazy" } = {}) {
  if (p.image) {
    const { src, largeur, hauteur, ajuste } = p.image;
    return `<div class="couverture couverture--${ajuste}">
          <img src="${src}" width="${largeur}" height="${hauteur}" alt="" loading="${chargement}" decoding="async">
        </div>`;
  }
  // Pas de capture pour ce projet : une couverture graphique en CSS
  return `<div class="couverture couverture--nuit" aria-hidden="true">
          <span class="couverture__etoiles"></span>
          <span class="couverture__texte">Nuit de l'Info<strong>2025</strong></span>
        </div>`;
}

function carteProjet(p, lang, i) {
  const c = p[lang];
  const t = ui[lang];
  return `<li class="carte-projet" ${apparition(i)}>
        ${couverture(p)}
        <div class="carte-projet__corps">
          <p class="carte-projet__type">${c.type} <span aria-hidden="true">·</span> ${c.date}</p>
          <h3><a class="lien-etendu" href="${routeProjet(p.slug, lang)}">${c.titreCourt}</a></h3>
          <p>${c.chapo}</p>
          ${tags(p.tags.slice(0, 4), t.technos)}
          <span class="carte-projet__suite" aria-hidden="true">${t.lireEtude} ${icones.fleche}</span>
        </div>
      </li>`;
}

// En-tête commun aux pages intérieures
function entetePage({ surtitre: st, h1, intro = "", classe = "", retour = "" }) {
  return `<section class="entete-page ${classe}">
      <div class="entete-page__fond" aria-hidden="true"></div>
      <div class="conteneur">
        ${retour || `<div ${apparition()}>${surtitre(st)}</div>`}
        <h1 ${apparition(1)}>${h1}</h1>
        ${intro ? `<div class="entete-page__intro" ${apparition(2)}>${intro}</div>` : ""}
      </div>
    </section>`;
}

// ---------- Accueil ----------

export function pageAccueil(lang) {
  const a = accueil[lang];
  const t = ui[lang];
  const jsonld = `
  <script type="application/ld+json">
  ${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lucie Valette",
    jobTitle: lang === "fr" ? "Développeuse web full-stack" : "Full-stack web developer",
    email: `mailto:${site.email}`,
    url: `${site.url}/`,
    image: `${site.url}${site.photo}`,
    address: { "@type": "PostalAddress", addressLocality: "Montpellier", addressCountry: "FR" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "IUT de Montpellier" },
      { "@type": "CollegeOrUniversity", name: "IUT d'Aix-Marseille, site d'Arles" },
    ],
    knowsLanguage: ["fr", "en"],
    sameAs: [site.linkedin, site.github],
  })}
  </script>`;

  const rubanTags = stack.map((s) => `<li>${s}</li>`).join("");

  const contenu = `
    <section class="hero">
      <div class="hero__fond" aria-hidden="true">
        <span class="halo halo--1"></span><span class="halo halo--2"></span><span class="halo halo--3"></span>
        <span class="grille-fond"></span>
      </div>
      <div class="conteneur hero__grille">
        <div class="hero__texte">
          <p class="pastille" ${apparition()}><span class="pastille__point" aria-hidden="true"></span>${a.statut}</p>
          <h1 class="hero__nom" ${apparition(1)}>Lucie <span>Valette</span></h1>
          <p class="hero__role" ${apparition(2)}>${a.role}</p>
          <p class="hero__intro" ${apparition(3)}>${a.intro}</p>
          <div class="hero__actions" ${apparition(4)}>
            <a class="bouton" href="${routes.projets[lang]}">${t.voirProjets} ${icones.fleche}</a>
            <a class="bouton bouton--clair" href="${site.cv}" download>${icones.telecharger} ${t.cvLong}</a>
          </div>
          <ul class="hero__liens" ${apparition(5)}>
            <li><a href="mailto:${site.email}">${icones.mail}<span>${site.email}</span></a></li>
            <li><a href="${site.linkedin}">${icones.personne}<span>LinkedIn</span></a></li>
            <li><a href="${site.github}">${icones.code}<span>GitHub</span></a></li>
          </ul>
        </div>
        <div class="hero__visuel" ${apparition(2)}>
          <div class="portrait">
            <img src="${site.photo}" alt="${a.photoAlt}" width="800" height="1000" fetchpriority="high">
          </div>
          <ul class="flottants" aria-hidden="true">
            <li class="flottant flottant--1">PHP</li>
            <li class="flottant flottant--2">Docker</li>
            <li class="flottant flottant--3">Git</li>
            <li class="flottant flottant--4">GitLab CI</li>
            <li class="flottant flottant--5">Docker Compose</li>
          </ul>
        </div>
      </div>
      <a class="hero__defiler" href="#apercu" aria-hidden="true" tabindex="-1">${icones.bas}<span>${t.defiler}</span></a>
    </section>

    <section class="faits" id="apercu" aria-label="${lang === "fr" ? "En bref" : "At a glance"}">
      <dl class="conteneur faits__grille">
        ${a.faits.map((f, i) => `<div class="fait" ${apparition(i)}><dt>${f.titre}</dt><dd>${f.texte}</dd></div>`).join("\n        ")}
      </dl>
    </section>

    <section class="section" aria-labelledby="projets-titre">
      <div class="conteneur">
        <div class="section__tete">
          <div ${apparition()}>
            ${surtitre(a.projetsSurtitre)}
            <h2 class="section__titre" id="projets-titre">${a.projetsTitre}</h2>
            <p class="section__intro">${a.projetsIntro}</p>
          </div>
        </div>
        <div class="projets-relies">
        ${filCartes}
        <ul class="grille-projets">
      ${projets.slice(0, 2).map((p, i) => carteProjet(p, lang, i)).join("\n      ")}
        </ul>
        <a class="bouton" href="${routes.projets[lang]}">${t.tousProjets} ${icones.fleche}</a>
        </div>
      </div>
    </section>

    <section class="section section--teinte section--stack" aria-labelledby="stack-titre">
      <div class="conteneur" ${apparition()}>
        ${surtitre(a.stackSurtitre)}
        <h2 class="section__titre" id="stack-titre">${a.stackTitre}</h2>
      </div>
      <div class="ruban" ${apparition(1)}>
        <ul class="ruban__piste">${rubanTags}</ul>
        <ul class="ruban__piste" aria-hidden="true">${rubanTags}</ul>
      </div>
      <div class="conteneur">
        <a class="lien-fleche" href="${routes.competences[lang]}">${parcours[lang].competences} ${icones.fleche}</a>
      </div>
    </section>

    <section class="appel" aria-labelledby="appel-titre">
      <div class="conteneur appel__grille" ${apparition()}>
        <div>
          <h2 id="appel-titre">${a.appelTitre}</h2>
          <p>${a.appelTexte}</p>
        </div>
        <div class="appel__actions">
          <a class="bouton bouton--inverse" href="${routes.contact[lang]}">${a.appelBouton} ${icones.fleche}</a>
          <a class="appel__mail" href="mailto:${site.email}">${site.email}</a>
        </div>
      </div>
    </section>`;

  return page({
    lang,
    cle: "accueil",
    titre: a.titre,
    description: a.description,
    chemin: routes.accueil[lang],
    alternatif: routes.accueil[autreLangue(lang)],
    contenu,
    jsonld,
  });
}

// ---------- Liste des projets ----------

// Les projets d'une catégorie, l'un sous l'autre. « titre » est le niveau de titre de chaque projet.
function listeProjets(categorie, lang, { titre, premiere = true }) {
  const t = ui[lang];
  const liste = projets.filter((pr) => pr.categorie === categorie);
  const lignes = liste
    .map((pr, i) => {
      const c = pr[lang];
      const points = c.points.length
        ? `<ul class="faits-liste">${c.points.map((x) => `<li>${x}</li>`).join("")}</ul>`
        : "";
      return `<article class="projet-ligne${i % 2 ? " projet-ligne--inverse" : ""}" ${apparition()}>
          <a class="projet-ligne__visuel" href="${routeProjet(pr.slug, lang)}" tabindex="-1" aria-hidden="true">
            ${couverture(pr, { chargement: premiere && i === 0 ? "eager" : "lazy" })}
          </a>
          <div class="projet-ligne__texte">
            <p class="carte-projet__type">${c.type} <span aria-hidden="true">·</span> ${c.date}</p>
            <${titre} class="projet-ligne__titre"><a href="${routeProjet(pr.slug, lang)}">${c.titre}</a></${titre}>
            <p class="projet-ligne__role">${c.role}</p>
            <p>${c.resume}</p>
            ${points}
            ${tags(pr.tags, t.technos)}
            <a class="bouton" href="${routeProjet(pr.slug, lang)}">${t.lireEtude}<span class="sr-only"> : ${c.titreCourt}</span> ${icones.fleche}</a>
          </div>
          ${i < liste.length - 1 ? filBoucle : ""}
        </article>`;
    })
    .join("\n        ");

  return `<div class="liste-projets">
        ${lignes}
        </div>`;
}

// Tous les projets, rangés par catégorie
export function pageProjetsListe(lang) {
  const p = pageProjets[lang];
  const groupes = categoriesProjets
    .map((cle, i) => {
      const c = pagesCategories[lang][cle];
      return `<section class="section section--serree" aria-labelledby="${cle}">
      <div class="conteneur">
        <div class="section__tete">
          <div>
            <h2 class="section__titre" id="${cle}">${c.nom}</h2>
            <p class="section__intro">${c.intro}</p>
          </div>
        </div>
        ${listeProjets(cle, lang, { titre: "h3", premiere: i === 0 })}
      </div>
    </section>`;
    })
    .join("\n    ");

  const contenu = `
    ${entetePage({ surtitre: p.surtitre, h1: p.h1, intro: `<p>${p.intro}</p>` })}
    ${groupes}`;

  return page({
    lang,
    cle: "projets",
    titre: p.titre,
    description: p.description,
    chemin: routes.projets[lang],
    alternatif: routes.projets[autreLangue(lang)],
    contenu,
  });
}

// Une page du sous-menu « Projets »
export function pageCategorie(cle, lang) {
  const c = pagesCategories[lang][cle];

  const contenu = `
    ${entetePage({
      h1: c.nom,
      intro: `<p>${c.intro}</p>`,
      retour: `<a class="retour" href="${routes.projets[lang]}">${icones.flecheGauche} ${ui[lang].retourProjets}</a>`,
    })}
    <section class="section section--serree">
      <div class="conteneur">
        ${listeProjets(cle, lang, { titre: "h2" })}
      </div>
    </section>`;

  return page({
    lang,
    cle,
    titre: `${c.nom} | Lucie Valette`,
    description: c.description,
    chemin: routes[cle][lang],
    alternatif: routes[cle][autreLangue(lang)],
    contenu,
  });
}

// ---------- Étude de cas ----------

export function pageEtude(pr, lang) {
  const c = pr[lang];
  const t = ui[lang];
  const index = projets.indexOf(pr);
  const precedent = projets[index - 1];
  const suivant = projets[index + 1];
  const corps = readFileSync(new URL(`./etudes-de-cas/${pr.slug}.${lang}.html`, import.meta.url), "utf8");

  const lienVoisin = (voisin, sens) => {
    if (!voisin) return `<span></span>`;
    const libelle = sens === "precedent" ? t.precedent : t.suivant;
    return `<a class="voisin voisin--${sens}" href="${routeProjet(voisin.slug, lang)}">
          <span class="voisin__sens">${sens === "precedent" ? icones.flecheGauche : ""}${libelle}${sens === "suivant" ? icones.fleche : ""}</span>
          <span class="voisin__titre">${voisin[lang].titreCourt}</span>
        </a>`;
  };

  const contenu = `
    <article class="etude">
      <header class="entete-page entete-page--etude">
        <div class="entete-page__fond" aria-hidden="true"></div>
        <div class="conteneur">
          <a class="retour" href="${routes.projets[lang]}" ${apparition()}>${icones.flecheGauche} ${t.retourProjets}</a>
          <p class="surtitre" ${apparition()}>${c.type} <span aria-hidden="true">·</span> ${c.date}</p>
          <h1 ${apparition(1)}>${c.titre}</h1>
          <p class="entete-page__chapo" ${apparition(2)}>${c.chapo}</p>
          <div ${apparition(3)}>${tags(pr.tags, t.technos)}</div>
        </div>
      </header>

      <div class="conteneur etude__grille">
        <aside class="etude__aside" aria-label="${t.enBref}">
          <div class="carte-meta" ${apparition()}>
            <p class="carte-meta__titre">${t.enBref}</p>
            <dl>
              ${c.meta.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("\n              ")}
            </dl>
          </div>
        </aside>
        <div class="etude__corps prose">
${corps}
        </div>
      </div>

      <nav class="conteneur etude__nav" aria-label="${lang === "fr" ? "Autres projets" : "Other projects"}">
        ${lienVoisin(precedent, "precedent")}
        ${lienVoisin(suivant, "suivant")}
      </nav>
    </article>`;

  return page({
    lang,
    cle: pr.categorie,
    sousPage: true,
    titre: c.titrePage,
    description: c.description,
    chemin: routeProjet(pr.slug, lang),
    alternatif: routeProjet(pr.slug, autreLangue(lang)),
    contenu,
  });
}

// ---------- Parcours ----------

// Page d'entrée : l'introduction, puis un lien vers chacune des quatre pages
export function pageParcours(lang) {
  const p = parcours[lang];

  const tuiles = sousParcours
    .map(
      (cle, i) => `<li id="${ancres[lang][cle]}" ${apparition(i)}><a class="tuile tuile--simple" href="${routes[cle][lang]}"><span class="tuile__titre">${p[cle]}</span><span class="tuile__texte">${pagesParcours[lang][cle].texte}</span>${icones.fleche}</a></li>`
    )
    .join("\n          ");

  const contenu = `
    ${entetePage({
      surtitre: p.surtitre,
      h1: p.h1,
      intro: p.intro.map((x) => `<p>${x}</p>`).join(""),
      classe: "entete-page--large",
    })}
    <div class="conteneur parcours">
      <ul class="tuiles">
          ${tuiles}
      </ul>
    </div>`;

  return page({
    lang,
    cle: "parcours",
    titre: p.titre,
    description: p.description,
    chemin: routes.parcours[lang],
    alternatif: routes.parcours[autreLangue(lang)],
    contenu,
  });
}

function blocExperiences(lang) {
  const t = ui[lang];
  // Les projets personnels restent dans la page Projets
  const frise = projets
    .filter((pr) => experiences[lang][pr.slug])
    .map((pr, i) => {
      const c = pr[lang];
      const e = experiences[lang][pr.slug];
      const points = c.points.length
        ? `<ul class="faits-liste">${c.points.map((x) => `<li>${x}</li>`).join("")}</ul>`
        : "";
      return `<li class="frise__element${pr.slug === "imag" ? " frise__element--vedette" : ""}" ${apparition()}>
            <p class="frise__date">${c.date}</p>
            <div class="frise__carte">
              <p class="frise__type">${c.type}</p>
              <h2>${e.poste}</h2>
              <p class="frise__lieu">${e.lieu}</p>
              <p>${c.resume}</p>
              ${points}
              ${tags(pr.tags, t.technos)}
              <a class="lien-fleche" href="${routeProjet(pr.slug, lang)}">${t.lireEtude}<span class="sr-only"> : ${c.titreCourt}</span> ${icones.fleche}</a>
            </div>
          </li>`;
    })
    .join("\n          ");

  return `<ol class="frise">
          ${frise}
        </ol>`;
}

function blocCompetences(lang) {
  const cartesCompetences = competences[lang]
    .map(
      (g, i) => `<div class="competence${g.vedette ? " competence--vedette" : ""}" ${apparition(i % 2)}>
            <dt>${g.titre}</dt>
            <dd>
              ${tags(g.tags)}
              <p>${g.texte}</p>
            </dd>
          </div>`
    )
    .join("\n          ");

  return `<dl class="competences">
          ${cartesCompetences}
        </dl>
        <p class="langues" ${apparition()}>${parcours[lang].langues}</p>`;
}

function blocFormations(lang) {
  const friseFormations = formations[lang]
    .map(
      (f) => `<li class="frise__element${f.actuelle ? " frise__element--actuelle" : ""}" ${apparition()}>
            <p class="frise__date">${f.date}</p>
            <div class="frise__carte frise__carte--simple">
              <h2>${f.titre}</h2>
              <p class="frise__lieu">${f.lieu}</p>
              <p>${f.texte}</p>
            </div>
          </li>`
    )
    .join("\n          ");

  return `<ol class="frise frise--compacte">
          ${friseFormations}
        </ol>`;
}

function blocHorsEcran(lang) {
  return `<div class="hors-ecran" ${apparition()}>
          <p>${parcours[lang].horsEcranTexte}</p>
        </div>`;
}

const blocsParcours = {
  experiences: blocExperiences,
  competences: blocCompetences,
  formations: blocFormations,
  horsEcran: blocHorsEcran,
};

// Une page du sous-menu « Parcours »
export function pageSousParcours(cle, lang) {
  const p = parcours[lang];
  const intro = cle === "formations" && p.introFormations ? `<p>${p.introFormations}</p>` : "";

  const contenu = `
    ${entetePage({
      h1: p[cle],
      intro,
      retour: `<a class="retour" href="${routes.parcours[lang]}">${icones.flecheGauche} ${p.surtitre}</a>`,
    })}
    <div class="conteneur parcours">
        ${blocsParcours[cle](lang)}
    </div>`;

  return page({
    lang,
    cle,
    titre: `${p[cle]} | Lucie Valette`,
    description: pagesParcours[lang][cle].description,
    chemin: routes[cle][lang],
    alternatif: routes[cle][autreLangue(lang)],
    contenu,
  });
}

// ---------- Portfolio d'apprentissage ----------

const portfolios = { but2: { fr: but2Fr, en: but2En }, but3: { fr: but3Fr, en: but3En } };

// Transforme un texte (une ligne ou une liste de lignes) en paragraphes.
// Les lignes qui se suivent et commencent par « - » forment une liste à puces.
function paragraphes(texte) {
  return [texte]
    .flat()
    .map((ligne) => (ligne.startsWith("- ") ? `<ul><li>${ligne.slice(2)}</li></ul>` : `<p>${ligne}</p>`))
    .join("")
    .replaceAll("</ul><ul>", "");
}

function figure({ src, largeur, hauteur, alt, legende, etroite }) {
  return `<figure class="figure${etroite ? " figure--narrow" : ""}">
              <img src="${src}" width="${largeur}" height="${hauteur}" loading="lazy" alt="${alt}">
              ${legende ? `<figcaption>${legende}</figcaption>` : ""}
            </figure>`;
}

// Un apprentissage critique ou une composante essentielle. Seules les parties présentes s'affichent ;
// une partie vide n'apparaît que dans un brouillon, avec la mention « À compléter ».
function elementApprentissage(e, id, lang, brouillon) {
  const t = apprentissage[lang];
  const partie = (nom) => {
    const texte = e[nom]?.length ? e[nom] : brouillon && nom in e ? t.aCompleter : "";
    if (!texte) return "";
    const contenu = nom === "acquis" ? `<ul>${texte.map((x) => `<li>${x}</li>`).join("")}</ul>` : paragraphes(texte);
    return `<h5>${t[nom]}</h5>
            ${contenu}`;
  };
  return `<article class="apprentissage" id="${id}">
            <h4><span class="apprentissage__code">${e.code}</span> ${e.titre}</h4>
            ${e.description ? paragraphes(e.description) : ""}
            ${["activites", "actions", "traces"].map(partie).join("")}
            ${e.image ? figure(e.image) : ""}
            ${["acquis", "analyse", "bilan"].map(partie).join("")}
          </article>`;
}

// Une page du sous-menu « Portfolio d'apprentissage »
export function pageApprentissage(cle, lang) {
  const p = portfolios[cle][lang];
  const t = apprentissage[lang];
  const { brouillon } = pagesApprentissage[cle];
  const ancre = (c, e) => `${lang === "fr" ? "competence" : "skill"}-${c.numero}${e ? `-${e.code.toLowerCase().replace(/[ .]/g, "-")}` : ""}`;

  const sommaire = p.competences
    .map(
      (c) => `<li><a href="#${ancre(c)}">${t.competence} ${c.numero} : ${c.titre}</a>
                <ul>${[...c.ac, ...c.ce].map((e) => `<li><a href="#${ancre(c, e)}" aria-label="${e.code} : ${e.titre}">${e.code}</a></li>`).join("")}</ul>
              </li>`
    )
    .join("\n              ");

  const competencesPage = p.competences
    .map((c) => {
      const elements = (liste) => liste.map((e) => elementApprentissage(e, ancre(c, e), lang, brouillon)).join("\n          ");
      return `<section class="portfolio__competence" aria-labelledby="${ancre(c)}">
          <h2 id="${ancre(c)}"><span class="portfolio__numero">${t.competence} ${c.numero}</span> ${c.titre}</h2>
          <p class="portfolio__domaine">${c.domaine}</p>
          <h3>${t.ac}</h3>
          ${elements(c.ac)}
          <h3>${t.ce}</h3>
          ${elements(c.ce)}
        </section>`;
    })
    .join("\n        ");

  const contenu = `
    ${entetePage({
      surtitre: p.surtitre,
      h1: p.h1,
      intro: p.intro.length ? paragraphes(p.intro) : brouillon ? paragraphes(t.aCompleter) : "",
    })}
    <div class="conteneur etude__grille">
      <nav class="etude__aside" aria-label="${t.sommaire}">
        <div class="carte-meta">
          <p class="carte-meta__titre">${t.sommaire}</p>
          <ol class="portfolio__sommaire">
              ${sommaire}
          </ol>
        </div>
      </nav>
      <div class="portfolio prose">
        ${competencesPage}
      </div>
    </div>`;

  return page({
    lang,
    cle,
    titre: `${p.h1} | Lucie Valette`,
    description: p.description,
    chemin: routes[cle][lang],
    alternatif: routes[cle][autreLangue(lang)],
    contenu,
  });
}

// ---------- Contact ----------

export function pageContact(lang) {
  const c = contact[lang];
  const t = ui[lang];

  const contenu = `
    <section class="entete-page entete-page--contact">
      <div class="entete-page__fond" aria-hidden="true"></div>
      <div class="conteneur contact__grille">
        <div class="contact__texte">
          <div ${apparition()}>${surtitre(c.surtitre)}</div>
          <h1 ${apparition(1)}>${c.h1}</h1>
          <p class="entete-page__intro" ${apparition(2)}>${c.intro}</p>
          <div class="contact__mail" ${apparition(3)}>
            <a href="mailto:${site.email}">${icones.mail}<span>${site.email}</span></a>
            <button class="bouton bouton--clair copie" type="button" hidden
              data-copie="${site.email}" data-ok="${t.copie}" data-echec="${t.copieEchec}">${icones.copier} ${t.copier}</button>
          </div>
          <p class="copie__retour" aria-live="polite"></p>
        </div>
        <div class="carte-meta carte-meta--contact" ${apparition(2)}>
          <h2 class="carte-meta__titre">${c.detailsTitre}</h2>
          <dl>
            ${c.details.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("\n            ")}
          </dl>
          <p class="pastille pastille--carte"><span class="pastille__point" aria-hidden="true"></span>${accueil[lang].statut}</p>
        </div>
      </div>
    </section>

    <section class="section section--serree" aria-labelledby="ailleurs-titre">
      <div class="conteneur">
        <h2 class="section__titre" id="ailleurs-titre" ${apparition()}>${c.liensTitre}</h2>
        <ul class="tuiles">
          <li ${apparition(0)}><a class="tuile" href="${site.linkedin}">${icones.personne}<span class="tuile__titre">LinkedIn</span><span class="tuile__texte">${c.liens.linkedin}</span>${icones.externe}</a></li>
          <li ${apparition(1)}><a class="tuile" href="${site.github}">${icones.code}<span class="tuile__titre">GitHub</span><span class="tuile__texte">${c.liens.github}</span>${icones.externe}</a></li>
          <li ${apparition(2)}><a class="tuile" href="${site.cv}" download>${icones.document}<span class="tuile__titre">${t.cv}</span><span class="tuile__texte">${c.liens.cv}</span>${icones.telecharger}</a></li>
        </ul>
      </div>
    </section>`;

  return page({
    lang,
    cle: "contact",
    titre: c.titre,
    description: c.description,
    chemin: routes.contact[lang],
    alternatif: routes.contact[autreLangue(lang)],
    contenu,
  });
}

// ---------- Mentions légales ----------

export function pageMentions(lang) {
  const m = mentions[lang];
  const contenu = `
    ${entetePage({ surtitre: "Lucie Valette", h1: m.h1 })}
    <section class="section section--serree">
      <div class="conteneur">
        <div class="prose prose--seule">${m.corps}
        </div>
      </div>
    </section>`;
  return page({
    lang,
    cle: "mentions",
    titre: m.titre,
    description: m.description,
    chemin: routes.mentions[lang],
    alternatif: routes.mentions[autreLangue(lang)],
    contenu,
  });
}

// ---------- Page 404 ----------

export function page404() {
  const contenu = `
    <section class="entete-page entete-page--404">
      <div class="entete-page__fond" aria-hidden="true"></div>
      <div class="conteneur">
        <p class="code-erreur" aria-hidden="true">404</p>
        <h1>Cette page n'existe pas</h1>
        <div class="entete-page__intro">
          <p>L'adresse a peut-être changé. Le site est maintenant découpé en pages : <a href="/projets/">projets</a>, <a href="/parcours/">parcours</a> et <a href="/contact/">contact</a>.</p>
        </div>
        <div lang="en" class="entete-page__intro">
          <h2>This page doesn't exist</h2>
          <p>The address may have changed. Head back to the <a href="/en/">English home page</a>.</p>
        </div>
        <p><a class="bouton" href="/">Retour à l'accueil ${icones.fleche}</a></p>
      </div>
    </section>`;
  return page({
    lang: "fr",
    cle: "",
    titre: "Page introuvable | Lucie Valette",
    description: "Cette page n'existe pas.",
    chemin: "/404.html",
    alternatif: "/en/",
    contenu,
    robots: "noindex",
  });
}
