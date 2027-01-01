// Génère le site statique dans le dossier _site/.
// Aucune dépendance : il suffit de Node.js 18 ou plus.
//   node construire.mjs

import { rmSync, mkdirSync, writeFileSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site, routes, routeProjet, categoriesProjets, sousParcours, sousApprentissage, projets } from "./src/donnees.mjs";
import {
  pageAccueil, pageProjetsListe, pageCategorie, pageEtude, pageParcours, pageSousParcours, pageApprentissage, pageContact, pageMentions, page404,
} from "./src/pages.mjs";

const racine = dirname(fileURLToPath(import.meta.url));
const sortie = join(racine, "_site");

rmSync(sortie, { recursive: true, force: true });
mkdirSync(sortie, { recursive: true });

// Fichiers copiés tels quels
for (const element of ["assets", "fichiers", "favicon.ico", "favicon.svg", "robots.txt", ".nojekyll"]) {
  cpSync(join(racine, element), join(sortie, element), { recursive: true });
}

// Écrit une page à son adresse : /projets/ devient _site/projets/index.html
let compteur = 0;
function ecrire(chemin, html) {
  const fichier = chemin.endsWith(".html") ? join(sortie, chemin) : join(sortie, chemin, "index.html");
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier, html);
  compteur++;
}

// Paires FR / EN, utilisées aussi pour le sitemap
const paires = [
  [routes.accueil, pageAccueil],
  [routes.projets, pageProjetsListe],
  ...categoriesProjets.map((cle) => [routes[cle], (lang) => pageCategorie(cle, lang)]),
  ...projets.map((p) => [
    { fr: routeProjet(p.slug, "fr"), en: routeProjet(p.slug, "en") },
    (lang) => pageEtude(p, lang),
  ]),
  [routes.parcours, pageParcours],
  ...sousParcours.map((cle) => [routes[cle], (lang) => pageSousParcours(cle, lang)]),
  ...sousApprentissage.map((cle) => [routes[cle], (lang) => pageApprentissage(cle, lang)]),
  [routes.contact, pageContact],
  [routes.mentions, pageMentions],
];

for (const [route, generer] of paires) {
  for (const lang of ["fr", "en"]) ecrire(route[lang], generer(lang));
}
ecrire("404.html", page404());

// Sitemap
const aujourdhui = new Date().toISOString().slice(0, 10);
const urls = paires
  .flatMap(([route]) =>
    ["fr", "en"].map(
      (lang) => `  <url>
    <loc>${site.url}${route[lang]}</loc>
    <lastmod>${aujourdhui}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="${site.url}${route.fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${site.url}${route.en}"/>
  </url>`
    )
  )
  .join("\n");
writeFileSync(
  join(sortie, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
);

console.log(`${compteur} pages générées dans _site/`);
