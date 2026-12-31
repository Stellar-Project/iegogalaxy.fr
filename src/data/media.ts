/**
 * Visuels dérivés des assets d'origine, préparés pour la mise en page
 * « portail » : logos recadrés, captures recadrées sur l'écran supérieur.
 * Les fichiers d'origine restent en place dans `public/assets/` ; les
 * fichiers dérivés sont produits par `scripts/build-art.mjs`
 * (`node scripts/build-art.mjs`). Les assets extraits des archives du jeu
 * (ciels, planètes, emblèmes, morceaux de menu) sont décrits dans
 * `src/data/galaxy.ts`.
 */

const ART = '/assets/global/art';

export const art = {
  /** Logos du jeu, marge transparente retirée. */
  logoGame: `${ART}/logo-sn-bb.webp`,
  logoSupernova: `${ART}/logo-supernova.webp`,
  logoBigBang: `${ART}/logo-bigbang.webp`,

  /** Key art d'origine du jeu (conservés) : utilisés en secours et dans la galerie. */
  hero: `${ART}/hero.webp`,
  heroMobile: `${ART}/hero-mobile.webp`,

  /** Autres visuels promotionnels du jeu, assombris, pour les sections immersives. */
  keyArt02: `${ART}/visuel-02.webp`,
  keyArt03: `${ART}/visuel-03.webp`,
  /** Fiche d'Arion Sherwind, en français. */
  match: `${ART}/jeu-match.webp`,
  menu: `${ART}/jeu-menu-principal.webp`,
  /** Vignettes des deux versions du jeu (demi gauche et demi droite du key art). */
  versionBigBang: `${ART}/version-bigbang.webp`,
  versionSupernova: `${ART}/version-supernova.webp`,

  /** Pictogramme de plateforme : console Nintendo 3DS détourée. */
  console3ds: `${ART}/nintendo-3ds.webp`,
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

/**
 * Vignettes des cartes d'actualités : de vrais écrans du jeu traduit,
 * et des captures de chapitres extraites des archives.
 */
export const newsThumbs: string[] = [
  screenshotsArt.mainMenu,
  screenshotsArt.pitch,
  screenshotsArt.titleSupernova,
];

export const gameLogoAlt = 'Logo Inazuma Eleven GO Galaxy — Supernova & Big Bang';
