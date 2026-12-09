# Kortado

Site de l’agence Kortado (Google Ads & LinkedIn, Lyon), hébergé sur Netlify (déploiement automatique à chaque push sur `main`).

## Pages

| Fichier | Adresse |
|---|---|
| index.html | / |
| google-ads.html | /google-ads |
| linkedin.html | /linkedin |
| agence.html | /agence |
| cas-clients.html | /cas-clients |
| contact.html | /contact |
| blog.html | /blog (liste des articles ; pour ajouter un article : une entrée de plus en tête de la liste `this.A` du script) |
| blog/ghostwriter-linkedin.html | /blog/ghostwriter-linkedin (article) |
| ressources.html | /ressources (guides et méthodes ; pour ajouter une ressource, une entrée de plus dans la liste `R` du script) |
| cas-paul.html, cas-clement.html, cas-spa.html, cas-team-building-rse.html, cas-recyclage.html | études de cas |
| mentions-legales.html, confidentialite.html | pages légales |
| guide-linkedin.html, merci-guide.html | lead magnet « Vole ma méthode LinkedIn » (formulaire puis page de téléchargement) |
| 404.html | page introuvable |

## Comment c’est construit

- Chaque page garde le gabarit issu de Claude Design dans `<template id="dc-tpl">` et sa logique dans le dernier `<script>`.
  `js/dc-lite.js` fait le rendu (liaisons `{{…}}`, `sc-if`, `sc-for`, clics).
- **Pour modifier un texte : le changer dans le `<template>`**, puis relancer `outils/prerender.py` (le contenu de `#dc-root` n’est qu’une copie pour le SEO).
- Images dans `images/` : kelian.png, robin.png, duo.png, tasse.png, tasse-agence.png, sticker-le-cool.png, sticker-graphique.png, sticker-accueil.png.
- Formulaires : Netlify Forms (`formulaires.html` déclare `rendez-vous`, `methode-12-etapes`, `ressource-google-ads`, `analyse-pdf`, `guide-linkedin`). Les réponses arrivent dans Netlify › Forms.
- Guide LinkedIn : le PDF est dans `ressources/guide-linkedin-kortado.pdf` (non indexé, voir `netlify.toml`). Pour le mettre à jour, remplacer le fichier en gardant le même nom.

## Blog

- Un article = un fichier `blog/<slug>.html` (gabarit de l’article « ghostwriter-linkedin » à copier), une entrée dans `this.A` de `blog.html`, une ligne dans `sitemap.xml`.
- Dates : `datePublished` / `dateModified` dans le JSON-LD de l’article ; ne changer `dateModified` que pour une vraie mise à jour du contenu.
- « Les plus lus » : champ `p` (1, 2, 3) dans `this.A`, choisi à la main ; le bloc s’affiche à partir de 2 articles choisis.
- Après modification : relancer `outils/prerender.py` (il traite aussi `blog/*.html`).
