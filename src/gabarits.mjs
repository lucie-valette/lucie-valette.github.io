// Morceaux de HTML communs à toutes les pages : <head>, menu, pied de page, petits composants.

import { site, routes, categoriesProjets, sousParcours, sousApprentissage, ui, parcours, pagesCategories, apprentissage } from "./donnees.mjs";

// ---------- Icônes (SVG en ligne, décoratives) ----------

const svg = (contenu, classe = "icone") =>
  `<svg class="${classe}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${contenu}</svg>`;

export const icones = {
  fleche: svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  flecheGauche: svg('<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>'),
  externe: svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  telecharger: svg('<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  copier: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>'),
  menu: svg('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>', "icone icone--menu"),
  fermer: svg('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>', "icone icone--fermer"),
  chevron: svg('<path d="m6 9 6 6 6-6"/>'),
  bas: svg('<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>'),
  code: svg('<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/>'),
  personne: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  document: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h6"/>'),
};

// ---------- Petits composants ----------

export const tags = (liste, libelle) =>
  `<ul class="tags"${libelle ? ` aria-label="${libelle}"` : ""}>${liste.map((t) => `<li>${t}</li>`).join("")}</ul>`;

export const surtitre = (texte) => `<p class="surtitre">${texte}</p>`;

// Ajoute l'animation d'apparition au défilement, avec un léger décalage optionnel
export const apparition = (delai = 0) =>
  `data-apparition${delai ? ` style="--delai: ${delai}"` : ""}`;

// ---------- Menu ----------

// « Projets », « Parcours » et « Portfolio d'apprentissage » ouvrent chacun un sous-menu
const sousMenus = {
  projets: { cles: categoriesProjets, nom: (k, lang) => pagesCategories[lang][k].nom },
  parcours: { cles: sousParcours, nom: (k, lang) => parcours[lang][k] },
  apprentissage: { cles: sousApprentissage, nom: (k, lang) => apprentissage[lang][k] },
};

// La balise <details> gère l'ouverture au clic et au clavier.
// « sousPage » : on est sur une étude de cas, donc à l'intérieur de la catégorie et pas sur sa page.
function sousMenu(parent, lang, cle, sousPage) {
  const { cles, nom } = sousMenus[parent];
  const actif = cle === parent || cles.includes(cle);
  const courant = ` aria-current="${sousPage ? "true" : "page"}"`;
  const liens = cles
    .map((k) => `<li><a href="${routes[k][lang]}"${k === cle ? courant : ""}>${nom(k, lang)}</a></li>`)
    .join("");
  return `<li><details class="sous-menu" data-sous-menu>
            <summary class="nav__lien"${actif ? ` aria-current="true"` : ""}>${ui[lang].nav[parent]} ${icones.chevron}</summary>
            <ul>${liens}</ul>
          </details></li>`;
}

function entete({ lang, cle, alternatif, sousPage }) {
  const t = ui[lang];
  const autre = lang === "fr" ? "en" : "fr";
  const liens = ["accueil", "projets", "parcours", "apprentissage", "contact"]
    .map((k) => {
      if (sousMenus[k]) return sousMenu(k, lang, cle, sousPage);
      const courant = k === cle ? ` aria-current="page"` : "";
      return `<li><a class="nav__lien" href="${routes[k][lang]}"${courant}>${t.nav[k]}</a></li>`;
    })
    .join("\n          ");

  return `<header class="entete" data-entete>
    <div class="entete__barre conteneur">
      <a class="logo" href="${routes.accueil[lang]}">
        <span class="logo__monogramme" aria-hidden="true">LV</span>
        <span class="logo__nom">Lucie Valette</span>
      </a>
      <button class="nav__bouton" type="button" aria-expanded="false" aria-controls="menu" hidden data-nav-bouton>
        ${icones.menu}${icones.fermer}<span class="nav__bouton-texte">${t.menu}</span>
      </button>
      <nav class="nav" id="menu" aria-label="${t.menuPrincipal}" data-nav>
        <ul class="nav__liste">
          ${liens}
        </ul>
        <div class="nav__actions">
          <a class="langue" href="${alternatif}" hreflang="${autre}" lang="${autre}">
            <span aria-hidden="true">${t.langueAutre}</span><span class="sr-only">${t.langueAutreLibelle}</span>
          </a>
          <a class="bouton bouton--petit" href="${site.cv}" download>${icones.telecharger}<span>${t.cv}</span></a>
        </div>
      </nav>
    </div>
  </header>`;
}

// ---------- Pied de page ----------

// Le portfolio d'apprentissage n'a pas de page d'entrée : le lien mène à l'année la plus récente
const portfolioRecent = routes[sousApprentissage.at(-1)];

function pied({ lang }) {
  const t = ui[lang];
  const annee = new Date().getFullYear();
  return `<footer class="pied">
    <div class="conteneur pied__grille">
      <div class="pied__marque">
        <a class="logo logo--pied" href="${routes.accueil[lang]}">
          <span class="logo__monogramme" aria-hidden="true">LV</span>
          <span class="logo__nom">Lucie Valette</span>
        </a>
        <p>${t.piedTitre}</p>
        <a class="pied__mail" href="mailto:${site.email}">${site.email}</a>
      </div>
      <nav class="pied__colonne" aria-label="${t.piedNav}">
        <h2>${t.piedNav}</h2>
        <ul>
          ${["accueil", "projets", "parcours", "apprentissage", "contact"].map((k) => `<li><a href="${(routes[k] || portfolioRecent)[lang]}">${t.nav[k]}</a></li>`).join("")}
        </ul>
      </nav>
      <div class="pied__colonne">
        <h2>${t.piedLiens}</h2>
        <ul>
          <li><a href="${site.linkedin}">LinkedIn</a></li>
          <li><a href="${site.github}">GitHub</a></li>
          <li><a href="${site.cv}" download>${t.cvPdf}</a></li>
        </ul>
      </div>
    </div>
    <div class="conteneur pied__bas">
      <p>© ${annee} Lucie Valette</p>
      <a href="${routes.mentions[lang]}">${t.mentions}</a>
      <a href="${site.depot}">${t.codeSource}</a>
    </div>
  </footer>`;
}

// ---------- Page complète ----------

export function page({
  lang,
  cle,
  titre,
  description,
  chemin,
  alternatif,
  contenu,
  jsonld = "",
  robots = "",
  sansEntete = false,
  sousPage = false,
}) {
  const t = ui[lang];
  const autre = lang === "fr" ? "en" : "fr";
  const [cheminFr, cheminEn] = lang === "fr" ? [chemin, alternatif] : [alternatif, chemin];
  const meta = robots
    ? `<meta name="robots" content="${robots}">`
    : `<link rel="canonical" href="${site.url}${chemin}">
  <link rel="alternate" hreflang="fr" href="${site.url}${cheminFr}">
  <link rel="alternate" hreflang="en" href="${site.url}${cheminEn}">
  <link rel="alternate" hreflang="x-default" href="${site.url}${cheminFr}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Lucie Valette">
  <meta property="og:title" content="${titre}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${site.url}${chemin}">
  <meta property="og:image" content="${site.url}/assets/img/partage.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${ui[autre].locale}">
  <meta name="twitter:card" content="summary_large_image">`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titre}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="Lucie Valette">
  <meta name="theme-color" content="#fffdfc">
  ${meta}
  <link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
  <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png?v=2">
  <link rel="preload" href="/assets/fonts/source-sans-3.woff" as="font" type="font/woff" crossorigin>
  <link rel="preload" href="/assets/fonts/lora.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/assets/css/style.css">
  <script>document.documentElement.classList.add("js");</script>
  <script src="/assets/js/main.js" defer></script>${jsonld}
</head>
<body>
  <a class="lien-evitement" href="#contenu">${t.evitement}</a>
  ${sansEntete ? "" : entete({ lang, cle, alternatif, sousPage })}
  <main id="contenu">
${contenu}
  </main>
  ${sansEntete ? "" : pied({ lang })}
</body>
</html>
`;
}
