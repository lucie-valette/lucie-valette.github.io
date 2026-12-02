# lucie-valette.github.io

Mon portfolio de développeuse web : https://lucie-valette.github.io

Le site présente mes expériences (stage à l'IMAG, Nuit de l'Info 2025, projet BotUp), mes compétences et mes formations, en français et en anglais.

## Choix techniques

- HTML et CSS écrits à la main, sans framework ni étape de build. Une seule feuille de style (`assets/css/style.css`) et un petit script (`assets/js/main.js`) pour le sommaire et le bouton qui copie l'adresse e-mail.
- Polices Lora et Source Sans 3 hébergées sur le site, sans appel à Google Fonts. Pas de cookie, pas de mesure d'audience.
- Accessibilité visée : niveau AA (navigation au clavier, contrastes, textes alternatifs, lien d'évitement).
- Vraies URL par page (`/projets/imag/`, `/en/projects/imag/`…) avec balises `hreflang`, sitemap et données structurées.

## Arborescence

```
index.html                 accueil en français
en/                        version anglaise
projets/                   études de cas (imag, botup, nuit-de-l-info)
mentions-legales/
fichiers/                  photo et CV, à remplacer sans toucher au code
assets/css, js, fonts, img
404.html, sitemap.xml, robots.txt
.github/workflows/         vérification et publication automatiques
```

## Changer la photo ou le CV

Tout se passe dans le dossier `fichiers/`. Il suffit de remplacer le fichier en gardant exactement le même nom :

- `fichiers/photo.jpg` : la photo affichée à côté de mon nom (format portrait 4:5, par exemple 800 × 1000 px) ;
- `fichiers/CV_Lucie_Valette.pdf` : le CV proposé au téléchargement.

## Lancer le site en local

Depuis la racine du dépôt :

```sh
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Un serveur est nécessaire, car les liens commencent par `/`.

## Publication

Chaque push sur la branche principale lance le workflow `.github/workflows/deploy.yml` :

1. vérification des liens internes (pages, images, ancres) avec lychee ;
2. publication sur GitHub Pages si la vérification passe.

Dans les paramètres du dépôt, la source de GitHub Pages doit être réglée sur « GitHub Actions » (Settings → Pages → Build and deployment → Source).
