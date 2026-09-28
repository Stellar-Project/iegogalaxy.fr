# iegogalaxy.fr

Le site du **Stellar Project**, un projet de fans qui traduit en français *Inazuma Eleven GO Galaxy* (Supernova et Big Bang) sur Nintendo 3DS.

On y trouve le patch à télécharger, un tutoriel d'installation, une FAQ, les actualités de la traduction et une page pour découvrir l'équipe. Le site est en ligne sur [iegogalaxy.fr](https://iegogalaxy.fr).

## Comment c'est fait

Le site est statique, construit avec [Astro](https://astro.build). Les composants qui ont besoin d'interactivité (navbar, recherche, carrousel, galerie...) sont écrits en React, et le style vient de Tailwind CSS avec quelques composants shadcn/ui.

Il n'y a plus de backend ni de base de données. Tout le contenu vit dans le dépôt : des fichiers TypeScript pour les données, du MDX pour les articles. Pour changer un texte, on modifie un fichier, on commit, et c'est tout.

## Lancer le projet chez soi

Il faut Node 22.12 ou plus récent.

```sh
git clone https://github.com/Stellar-Project/iegogalaxy.fr.git
cd iegogalaxy.fr
npm install
npm run dev
```

Le site est ensuite disponible sur `http://localhost:4321`. Comme le serveur tourne avec `--host`, il est aussi accessible depuis les autres appareils de ton réseau local, pratique pour tester sur téléphone.

Les autres commandes :

| Commande          | Ce qu'elle fait                                   |
| ----------------- | ------------------------------------------------- |
| `npm run build`   | Génère le site final dans le dossier `dist/`      |
| `npm run preview` | Sert le contenu de `dist/` pour vérifier le build |

## Où trouver quoi

```
src/
  pages/        Les routes du site (accueil, telechargement, tutoriel, faq...)
  components/   Les composants React, et ui/ pour ceux de shadcn
  content/      Les articles en MDX (actualites/, et wiki/ ou games/ si besoin)
  data/         Les données du site : patches, FAQ, équipe, crédits, timeline...
  layouts/      Les gabarits de page
  styles/       Le CSS global
public/
  assets/       Images, vidéos et logos
  sw.js         Le service worker (site installable en PWA)
```

## Modifier le contenu

**Publier une actualité.** Ajoute un fichier `.mdx` dans `src/content/actualites/` avec cet en-tête :

```mdx
---
title: "Le titre de l'article"
excerpt: "Une phrase de résumé"
category: "Mise à jour"
published: true
date: 2026-10-01
---

Ton texte ici, en Markdown.
```

Tant que `published` n'est pas à `true`, l'article n'apparaît pas. Il est automatiquement ajouté au flux RSS (`/rss.xml`).

**Sortir une nouvelle version du patch.** Ajoute une entrée dans `src/data/patches.ts` avec la version, la date, la taille, les liens de téléchargement et la liste des changements, et mets `isLatest: true` sur la plus récente (et `false` sur l'ancienne). Le reste du site, y compris le bloc de nouveautés et la version affichée dans le footer, se met à jour à partir de là.

**Le reste.** La FAQ est dans `src/data/faq.ts`, l'équipe dans `src/data/team.ts`, les crédits dans `src/data/credits.ts`, et les réglages généraux (nom du site, affichage de certaines sections, liens sociaux) dans `src/data/site-config.ts`.

## Une remarque sur la version du site

Le numéro de version affiché en bas de page est écrit à la main dans `src/components/Footer.tsx`. Pense à le changer en même temps que la version de `package.json` quand tu sors une release.

## Liens utiles

- Le patcher Windows : [IEGOGALAXY_PATCHER_FR](https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_FR)
- Le patcher 3DS : [IEGOGALAXY_PATCHER_3DS_FR](https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_3DS_FR)
- La documentation d'Astro : [docs.astro.build](https://docs.astro.build)

## Un mot sur le projet

Ce projet est fait par des fans, sans but lucratif, et n'est affilié ni à Level-5 ni à Nintendo. Le patch demande de posséder une copie de la version japonaise du jeu.

---

Fait par [Rinzler](https://github.com/TheRinzler65).