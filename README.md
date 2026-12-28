# iegogalaxy.fr

Le site du **Stellar Project**, un projet de fans qui traduit en français *Inazuma Eleven GO Galaxy* (Supernova et Big Bang) sur Nintendo 3DS.

On y trouve le patch à télécharger, un tutoriel d'installation, une FAQ, les actualités de la traduction et une page pour découvrir l'équipe. Le site est en ligne sur [iegogalaxy.fr](https://iegogalaxy.fr).

## Comment c'est fait

Le site est statique, construit avec [Astro](https://astro.build). L'essentiel des pages est rendu en composants Astro, avec du CSS écrit à la main complété par les classes utilitaires de Tailwind CSS. Les rares éléments qui demandent de l'interactivité côté navigateur (la galerie d'images des articles) sont écrits en React.

Le site est aussi installable en application (PWA) : le service worker est enregistré automatiquement en production, et un lien d'installation apparaît dans le pied de page quand le navigateur le propose.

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
  components/   site/ pour les composants Astro de mise en page
  content/      Les articles en MDX (actualites/, et wiki/ ou games/ si besoin)
  data/         Les données du site : patches, FAQ, équipe, crédits, timeline...
  layouts/      Les gabarits de page
  styles/       Le CSS global (thème clair et sombre)
public/
  assets/       Images, vidéos, logos et icônes de la PWA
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

**Sortir une nouvelle version du patch.** Ajoute une entrée dans `src/data/patches.ts` avec la version, la date, la taille, les liens de téléchargement, les liens des patchers (Windows, Nintendo 3DS, Linux — omets ceux qui n'existent pas) et la liste des changements, et mets `isLatest: true` sur la plus récente (et `false` sur l'ancienne). Le reste du site, y compris le bloc de nouveautés et la version affichée dans le footer, se met à jour à partir de là.

**Le reste.** La FAQ est dans `src/data/faq.ts`, l'équipe dans `src/data/team.ts`, les crédits dans `src/data/credits.ts`, et l'identité du site (nom, description, image de partage, liens sociaux) dans `src/data/site-config.ts`.

## Les numéros de version

Ils sont lus automatiquement : la version du site vient de `package.json`, et la version du patch de la dernière entrée de `src/data/patches.ts` marquée `isLatest: true`. Les deux s'affichent en bas de page — rien à changer à la main.

## Publier

Deux scripts font le travail de bout en bout. Il faut juste une **clé SSH autorisée** sur le serveur (aucun mot de passe, aucun sudo).

### Sortir une nouvelle version du patch

```sh
node scripts/release-patch.mjs 2.0 patch_supernova.zip patch_bigbang.zip \
  --notes "Chapitre 1 retraduit et 99 % des images terminées."
```

Le script calcule les empreintes SHA256, téléverse les archives dans le dossier de la version, génère `manifest.json` et `sha256sums.txt`, fait pointer `latest/` sur la nouvelle version **par liens durs** (aucun doublon de 2 Go), met à jour `versions.json` lu par les patchers — en gardant l'historique et des URLs propres à chaque version — et ajoute l'entrée correspondante dans `src/data/patches.ts`.

Options : `--date "28 Juin 2024"`, `--dry-run` (montre tout sans rien modifier), `--skip-site` (serveur de patchs uniquement).

Toujours commencer par un `--dry-run` : il affiche les deux manifestes qui seraient publiés.

### Mettre le site en ligne

```sh
scripts/deploy-site.sh            # build + déploiement + vérifications
scripts/deploy-site.sh --dry-run  # simulation
```

Les fichiers sont remplacés un par un, puis les fichiers devenus inutiles sont supprimés — le site n'est jamais mis à plat. Un garde-fou abandonne l'opération si la comparaison de fichiers annonce trop de suppressions.

## Liens utiles

- Le patcher Windows : [IEGOGALAXY_PATCHER_FR](https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_FR)
- Le patcher 3DS : [IEGOGALAXY_PATCHER_3DS_FR](https://github.com/Stellar-Project/IEGOGALAXY_PATCHER_3DS_FR)
- La documentation d'Astro : [docs.astro.build](https://docs.astro.build)

## Un mot sur le projet

Ce projet est fait par des fans, sans but lucratif, et n'est affilié ni à Level-5 ni à Nintendo. Le patch demande de posséder une copie de la version japonaise du jeu.

---

Fait par [Rinzler](https://github.com/TheRinzler65).