/**
 * Visuels dérivés des assets d'origine, préparés pour la mise en page
 * « portail » : logos recadrés, compositions de bannières et de fonds,
 * captures recadrées. Les fichiers d'origine restent en place dans
 * `public/assets/` ; les fichiers dérivés sont produits par
 * `scripts/build-art.mjs` (`node scripts/build-art.mjs`).
 */

const ART = '/assets/global/art';

export const art = {
  /** Logos du jeu, marge transparente retirée. */
  logoGame: `${ART}/logo-sn-bb.webp`,
  logoSupernova: `${ART}/logo-supernova.webp`,
  logoBigBang: `${ART}/logo-bigbang.webp`,

  /** Key art principal : visuel large, et cadrage de la moitié droite pour les écrans étroits. */
  hero: `${ART}/hero.webp`,
  heroMobile: `${ART}/hero-mobile.webp`,

  /** Autres visuels promotionnels du jeu, assombris, pour les sections immersives. */
  keyArt02: `${ART}/visuel-02.webp`,
  keyArt03: `${ART}/visuel-03.webp`,
  /** Capture d'un match, recadrée sur l'écran supérieur : visuel de la bannière « En jeu ». */
  /** Fiche d'Arion Sherwind, en français. */
  match: `${ART}/jeu-match.webp`,
  menu: `${ART}/jeu-menu-principal.webp`,
  /** Vignettes des deux versions du jeu (demi gauche et demi droite du key art). */
  versionBigBang: `${ART}/version-bigbang.webp`,
  versionSupernova: `${ART}/version-supernova.webp`,

  /** Pictogramme de plateforme : console Nintendo 3DS détourée. */
  console3ds: `${ART}/nintendo-3ds.webp`,
} as const;

/**
 * Visuels composés des bannières du portail : un fond tiré du jeu (capture ou
 * key art) et une illustration d'Esprit posée par-dessus. Dans les fichiers
 * `bandeau-*.webp`, le nom rappelle la provenance du fond ; l'Esprit reste
 * une vignette, sans nom.
 */
export const bannerArt = {
  download: `${ART}/bandeau-telechargement.webp`,
  tutorial: `${ART}/bandeau-tutoriel.webp`,
  spirits: `${ART}/bandeau-esprits.webp`,
  wiki: `${ART}/bandeau-wiki.webp`,
  faq: `${ART}/bandeau-faq.webp`,
  news: `${ART}/bandeau-actualites.webp`,
  team: `${ART}/bandeau-equipe.webp`,
  games: `${ART}/bandeau-jeux.webp`,
} as const;

export const screenshotsArt = {
  /** Écran-titre de la version Supernova. */
  mainMenu: `${ART}/jeu-menu-principal.webp`,
  goal: `${ART}/jeu-but.webp`,
  exploration: `${ART}/jeu-exploration.webp`,
  titleSupernova: `${ART}/jeu-titre-supernova.webp`,
  titleBigBang: `${ART}/jeu-titre-bigbang.webp`,
  /** Fiche d'Arion Sherwind, en français. */
  match: `${ART}/jeu-match.webp`,
  menu: `${ART}/jeu-menu-principal.webp`,
  team: `${ART}/jeu-equipe.webp`,
  techniques: `${ART}/jeu-techniques.webp`,
  controls: `${ART}/jeu-commandes.webp`,
  /** Fiche d'un joueur, en français. */
  stats: `${ART}/jeu-statistiques.webp`,
  /** Écran des conditions de victoire d'un match. */
  pitch: `${ART}/jeu-terrain.webp`,
  objective: `${ART}/jeu-objectif.webp`,
} as const;

/** Vignettes des cartes d'actualités, de la plus récente à la plus ancienne. */
export const newsThumbs: string[] = [
  screenshotsArt.mainMenu,
  screenshotsArt.techniques,
  screenshotsArt.titleSupernova,
];

export const gameLogoAlt = 'Logo Inazuma Eleven GO Galaxy — Supernova & Big Bang';
