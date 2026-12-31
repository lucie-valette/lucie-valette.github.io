# lucie-valette.github.io

Mon portfolio de développeuse web : https://lucie-valette.github.io

Le site présente mes projets (Vigie, stage à l'IMAG, Nuit de l'Info 2025 et 2026, projet Docker et monitoring, projet BotUp), mon parcours et mes compétences, en français et en anglais.

## Pages

| Français | Anglais | Contenu |
| --- | --- | --- |
| `/` | `/en/` | Accueil : présentation, projets phares, outils |
| `/projets/` | `/en/projects/` | Tous les projets par catégorie, puis une étude de cas par projet |
| `/projets/professionnels-et-academiques/` | `/en/projects/professional-and-academic/` | Projets professionnels et académiques |
| `/projets/personnels/` | `/en/projects/personal/` | Projets personnels |
| `/parcours/` | `/en/background/` | Introduction, liens vers les quatre pages du parcours |
| `/parcours/experiences/` | `/en/background/experience/` | Expériences |
| `/parcours/competences/` | `/en/background/skills/` | Compétences |
| `/parcours/formations/` | `/en/background/education/` | Formations |
| `/parcours/hors-ecran/` | `/en/background/away/` | En dehors de l'écran |
| `/portfolio-apprentissage/but-2/` | `/en/learning-portfolio/but-2/` | Portfolio d'apprentissage du BUT 2 |
| `/portfolio-apprentissage/but-3/` | `/en/learning-portfolio/but-3/` | Portfolio d'apprentissage du BUT 3 (brouillon, non publié) |
| `/contact/` | `/en/contact/` | E-mail, disponibilité, liens |
| `/mentions-legales/` | `/en/legal-notice/` | Mentions légales |

## Choix techniques

- Un petit générateur de site statique écrit en Node.js, sans aucune dépendance (`construire.mjs`). Le menu, le pied de page et les balises `<head>` sont écrits une seule fois et partagés par toutes les pages, dans les deux langues.
- CSS écrit à la main (`assets/css/style.css`), mise en page pleine largeur, animations au défilement et transitions entre les pages. Toutes les animations sont coupées si le système demande de réduire les mouvements.
- Un script sans bibliothèque (`assets/js/main.js`) : menu mobile, animations, fermeture des sous-menus, copie de l'adresse e-mail. Sans JavaScript, tout le contenu reste lisible.
- Polices Lora et Source Sans 3 hébergées sur le site, sans appel à Google Fonts. Pas de cookie, pas de mesure d'audience.
- Accessibilité visée : niveau AA (navigation au clavier, contrastes, textes alternatifs, lien d'évitement).
- Vraies URL par page avec balises `hreflang`, sitemap généré automatiquement et données structurées.

## Arborescence

```
construire.mjs             génère le site dans _site/
src/donnees.mjs            tous les textes FR et EN (projets, parcours, contact…)
src/etudes-de-cas/         corps des études de cas, un fichier HTML par projet et par langue
src/apprentissage/         textes du portfolio d'apprentissage, un fichier par année et par langue
src/gabarits.mjs           <head>, menu, pied de page
src/pages.mjs              structure de chaque page
assets/css, js, fonts, img
fichiers/                  photo et CV, à remplacer sans toucher au code
.github/workflows/         construction, vérification et publication automatiques
```

## Modifier un texte

- Textes courts (accroche, projets, compétences, formations, contact) : `src/donnees.mjs`.
- Corps d'une étude de cas : `src/etudes-de-cas/<projet>.<langue>.html`.

- Portfolio d'apprentissage : `src/apprentissage/<année>.<langue>.mjs`.

## Brouillon du BUT 3

Tant que `but3` est en brouillon dans `src/donnees.mjs`, la page n'est ni publiée ni dans le menu. Pour la voir en local : `node construire.mjs --brouillons`. Pour la publier, passer `brouillon` à `false`.

## Changer la photo ou le CV

Tout se passe dans le dossier `fichiers/`. Il suffit de remplacer le fichier en gardant exactement le même nom :

- `fichiers/photo.jpg` : la photo de la page d'accueil (format portrait 4:5, par exemple 800 × 1000 px) ;
- `fichiers/CV_Lucie_Valette.pdf` : le CV proposé au téléchargement.

## Lancer le site en local

Il faut Node.js 18 ou plus. Depuis la racine du dépôt :

```sh
node construire.mjs
cd _site && python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Un serveur est nécessaire, car les liens commencent par `/`.

## Publication

Chaque push sur la branche principale lance le workflow `.github/workflows/deploy.yml` :

1. génération du site avec `node construire.mjs` ;
2. vérification des liens internes (pages, images, ancres) avec lychee ;
3. publication du dossier `_site/` sur GitHub Pages si la vérification passe.

Dans les paramètres du dépôt, la source de GitHub Pages doit être réglée sur « GitHub Actions » (Settings → Pages → Build and deployment → Source).
