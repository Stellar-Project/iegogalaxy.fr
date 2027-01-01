/**
 * Assets extraits des archives du jeu et préparés pour le site.
 *
 * Tous les visuels de ce module proviennent des archives d'Inazuma Eleven GO
 * Galaxy (Supernova / Big Bang) : éléments d'interface (`data/menu/*.xa`),
 * emblèmes (`data/img/emblem`), visages (`data/img/bustup/face`), décors de
 * ciel (`data/map/space_menu`, `data/img/ep`), captures de chapitres
 * (`data/img/event`) et fonds de planètes (`data/menu/story_*_d.xa`).
 *
 * Les fichiers d'origine restent en place ; les dérivés sont écrits dans
 * `public/assets/galaxy/`.
 *
 * Règle : aucun nom n'est inventé. Un emblème est nommé d'après le texte
 * français que le jeu affiche à côté de lui (fiches de chapitre traduites) ;
 * un visage de personnage n'est jamais nommé, seulement décrit.
 */

const GALAXY = '/assets/galaxy';
const ART = '/assets/global/art';

export const galaxy = {
  /* Ciels et matières du jeu */
  starfield: `${GALAXY}/starfield.webp`,
  starfieldLight: `${GALAXY}/starfield-light.webp`,
  spaceVeil: `${GALAXY}/space-veil.webp`,
  hexSupernova: `${GALAXY}/hex-supernova.webp`,
  hexBigbang: `${GALAXY}/hex-bigbang.webp`,
  hexSupernovaBand: `${GALAXY}/hex-supernova-band.webp`,
  hexBigbangBand: `${GALAXY}/hex-bigbang-band.webp`,
  /** Épées de l'écran-titre des deux versions, réunies : bleu Big Bang à gauche, violet Supernova à droite. */
  swordsSnBb: `${GALAXY}/swords-sn-bb.webp`,

  /* Héros et en-têtes composés à partir des décors du jeu */
  hero: `${GALAXY}/hero-galaxy.webp`,
  heroMobile: `${GALAXY}/hero-galaxy-mobile.webp`,
  pageHead: `${GALAXY}/pagehead-galaxy.webp`,

  /* Planètes et décors spatiaux du jeu */
  planetSpace: `${GALAXY}/planet-space.webp`,
  earthSpace: `${GALAXY}/earth-space.webp`,
  crystalStage: `${GALAXY}/crystal-stage.webp`,
  spaceCity: `${GALAXY}/space-city.webp`,
  lunarStage: `${GALAXY}/lunar-stage.webp`,
  stageGrass: `${GALAXY}/stage-grass.webp`,
  skyEarth: `${GALAXY}/sky-earth.webp`,
  skyFaram: `${GALAXY}/sky-faram.webp`,
  lostPlanet: `${GALAXY}/lost-planet.webp`,

  /* Vignettes de chapitres du jeu (cadre retiré) */
  epGalaxyShot: `${GALAXY}/ep-galaxy-shot.webp`,
  epDuelShot: `${GALAXY}/ep-duel-shot.webp`,
  epStadiumShot: `${GALAXY}/ep-stadium-shot.webp`,
  epCutinShot: `${GALAXY}/ep-cutin-shot.webp`,

  /* Les cinq planètes adverses, telles qu'affichées dans le mode Histoire,
     plus la planète morcelée de la galaxie perdue (map/space_menu/space_07_lost.xc). */
  planets: {
    earth: `${GALAXY}/planet-earth.webp`,
    silicia: `${GALAXY}/planet-silicia.webp`,
    naiadi: `${GALAXY}/planet-naiadi.webp`,
    magmavia: `${GALAXY}/planet-magmavia.webp`,
    fertilia: `${GALAXY}/planet-fertilia.webp`,
    falam: `${GALAXY}/planet-falam.webp`,
    lost: `${GALAXY}/lost-planet.webp`,
  },

  /* Emblèmes d'équipes.

     Chaque clé nomme l'équipe que l'emblème représente, d'après les planches
     du mode Histoire du jeu (data/menu/story_05_d.xa à story_10_d.xa) : sur
     chacune, l'emblème de l'équipe adverse figure sous le nom de la planète,
     à côté de ses personnages.

     Les noms de fichiers, eux, datent de la première extraction et ne
     correspondent pas tous à l'équipe qu'ils montrent — ils sont conservés
     tels quels pour ne rien casser ailleurs sur le site. C'est la clé qui fait
     foi, et elle est vérifiée contre le jeu. */
  emblems: {
    /** Les Loups d'Ouzbékistan — planche story_05_d.xa. */
    ouzbekistan: `${GALAXY}/emblems/loups-ouzbekistan.webp`,
    /** Les dragons de feu de Corée — planche story_01_d.xa. */
    dragonsCoree: `${GALAXY}/emblems/dragons-coree.webp`,
    /** Les big waves d'Australie — planche story_02_d.xa. */
    bigWavesAustralie: `${GALAXY}/emblems/big-waves-australie.webp`,
    /** Les Sabres du Désert d'Arabie Saoudite — planche story_03_d.xa. */
    sabresArabie: `${GALAXY}/emblems/sabres-arabie.webp`,
    /** Les tigres de Thaïlande — planche story_04_d.xa. */
    tigresThailande: `${GALAXY}/emblems/tigres-thailande.webp`,
    /** Le Onze de Silicia — planche story_06_d.xa (écu jaune et or). */
    silicia: `${GALAXY}/emblems/naiadi.webp`,
    /** Le Onze de Naiadi — planche story_07_d.xa (fleur turquoise). */
    naiadi: `${GALAXY}/emblems/magmavia.webp`,
    /** Le Onze de Magmavia — planche story_08_d.xa (écu rouge et noir). */
    magmavia: `${GALAXY}/emblems/fertilia.webp`,
    /** Le Onze de Fertilia — planche story_09_d.xa (flamme verte et orange). */
    fertilia: `${GALAXY}/emblems/falam-medius.webp`,
    /** Falam Medius — planche story_10_d.xa (crête violette). */
    falam: `${GALAXY}/emblems/white-lion.webp`,
    tealStar: `${GALAXY}/emblems/teal-star.webp`,
    goldPhoenix: `${GALAXY}/emblems/gold-phoenix.webp`,
    whiteLion: `${GALAXY}/emblems/white-lion.webp`,
    goldWing: `${GALAXY}/emblems/gold-wing.webp`,
    purpleWings: `${GALAXY}/emblems/purple-wings.webp`,
    fleurDeLis: `${GALAXY}/emblems/fleur-de-lis.webp`,
    darkDragon: `${GALAXY}/emblems/dark-dragon.webp`,
    swordWings: `${GALAXY}/emblems/sword-wings.webp`,
    tealStarWings: `${GALAXY}/emblems/teal-star-wings.webp`,
    zigzag: `${GALAXY}/emblems/zigzag.webp`,
  },

  /* Visages de personnages (jamais nommés) */
  faces: {
    a: `${GALAXY}/faces/tenma.webp`,
    b: `${GALAXY}/faces/tsurugi.webp`,
    c: `${GALAXY}/faces/kusaka.webp`,
    d: `${GALAXY}/faces/minaho.webp`,
    e: `${GALAXY}/faces/manabe.webp`,
    f: `${GALAXY}/faces/matatagi.webp`,
    g: `${GALAXY}/faces/tetsukado.webp`,
    h: `${GALAXY}/faces/shindou.webp`,
    i: `${GALAXY}/faces/kuroi.webp`,
    j: `${GALAXY}/faces/ibuki.webp`,
  },

  /* Morceaux d'interface du jeu */
  ui: {
    panelFrame: `${GALAXY}/ui/panel-frame.webp`,
    frameTop: `${GALAXY}/ui/frame-top.webp`,
    tileBlue: `${GALAXY}/ui/tile-blue.webp`,
    loadingBall: `${GALAXY}/ui/loading-ball.webp`,
    ballGold: `${GALAXY}/ui/ball-gold.webp`,
    sparkle: `${GALAXY}/ui/sparkle.webp`,
    logoSupernovaIngame: `${GALAXY}/ui/logo-supernova-ingame.webp`,
    logoBigbangIngame: `${GALAXY}/ui/logo-bigbang-ingame.webp`,
  },

  /* Usage unique et ponctuel : une seule illustration d'Esprit */
  // illustration n° 18 — unique Esprit affiché (voir src/data/spirits.ts)
  spiritTotem: `${GALAXY}/spirit-totem.webp`,

  /* Logos existants (conservés) */
  logoGame: `${ART}/logo-sn-bb.webp`,
} as const;

/**
 * La traversée de la galaxie, telle que le jeu la présente dans ses fiches de
 * chapitre : à chaque chapitre, une planète et l'équipe qui y joue. Les noms
 * d'équipes sont ceux affichés par la traduction du jeu (« VS … ») ; les
 * titres de chapitres viennent de ces mêmes fiches. Rien n'est inventé.
 */
export const galaxyRoute = [
  {
    chapter: 'Chapitre 1',
    title: 'La pire équipe Inazuma !',
    opponent: 'Les dragons de feu de Corée',
    planet: galaxy.planets.earth,
    planetAlt: 'Planète bleue vue de l’espace, telle qu’affichée par le jeu',
    emblem: galaxy.emblems.dragonsCoree,
    emblemAlt: 'Emblème des dragons de feu de Corée',
  },
  {
    chapter: 'Chapitre 2',
    title: 'La vérité cachée sur l’équipe !',
    opponent: 'Les big waves d’Australie',
    planet: galaxy.planets.earth,
    planetAlt: 'Planète bleue vue de l’espace, telle qu’affichée par le jeu',
    emblem: galaxy.emblems.bigWavesAustralie,
    emblemAlt: 'Emblème des big waves d’Australie',
  },
  {
    chapter: 'Chapitre 3',
    title: 'Les larmes de l’Empereur',
    opponent: 'Les Sabres du Désert d’Arabie Saoudite',
    planet: galaxy.planets.earth,
    planetAlt: 'Planète bleue vue de l’espace, telle qu’affichée par le jeu',
    emblem: galaxy.emblems.sabresArabie,
    emblemAlt: 'Emblème des Sabres du Désert d’Arabie Saoudite',
  },
  {
    chapter: 'Chapitre 4',
    title: 'Le secret de la victoire',
    opponent: 'Les tigres de Thaïlande',
    planet: galaxy.planets.earth,
    planetAlt: 'Planète bleue vue de l’espace, telle qu’affichée par le jeu',
    emblem: galaxy.emblems.tigresThailande,
    emblemAlt: 'Emblème des tigres de Thaïlande',
  },
  {
    chapter: 'Chapitre 5',
    title: 'Les Visiteurs',
    opponent: 'Les Loups d’Ouzbékistan',
    planet: galaxy.planets.earth,
    planetAlt: 'Planète bleue vue de l’espace, telle qu’affichée par le jeu',
    emblem: galaxy.emblems.ouzbekistan,
    emblemAlt: 'Emblème des Loups d’Ouzbékistan',
  },
  {
    chapter: 'Chapitre 6',
    title: 'Voyage dans l’espace !',
    opponent: 'Le Onze de Silicia, la Planète de sable',
    planet: galaxy.planets.silicia,
    planetAlt: 'Planète de sable, vignette du mode Histoire',
    emblem: galaxy.emblems.silicia,
    emblemAlt: 'Emblème du Onze de Silicia',
  },
  {
    chapter: 'Chapitre 7',
    title: 'Résurgence du côté obscur',
    opponent: 'Le Onze de Naiadi, Les Guerriers de l’eau',
    planet: galaxy.planets.naiadi,
    planetAlt: 'Planète à anneau turquoise, vignette du mode Histoire',
    emblem: galaxy.emblems.naiadi,
    emblemAlt: 'Emblème du Onze de Naiadi',
  },
  {
    chapter: 'Chapitre 8',
    title: 'Les Guerriers sans ailes',
    opponent: 'Le Onze de Magmavia, La Planète ardente',
    planet: galaxy.planets.magmavia,
    planetAlt: 'Planète ardente, vignette du mode Histoire',
    emblem: galaxy.emblems.magmavia,
    emblemAlt: 'Emblème du Onze de Magmavia',
  },
  {
    chapter: 'Chapitre 9',
    title: 'Adieu',
    opponent: 'Le Onze de Fertilia, La Planète verte',
    planet: galaxy.planets.fertilia,
    planetAlt: 'Planète verte, vignette du mode Histoire',
    emblem: galaxy.emblems.fertilia,
    emblemAlt: 'Emblème du Onze de Fertilia',
  },
  {
    chapter: 'Chapitre 10',
    title: 'Notre dernière bataille',
    opponent: 'Falam Medius',
    planet: galaxy.planets.falam,
    planetAlt: 'Planète à anneau violet, vignette du mode Histoire',
    emblem: galaxy.emblems.falam,
    emblemAlt: 'Emblème de Falam Medius',
  },
] as const;

/** Planètes nommées par le jeu, utilisées en pied de page. */
export const namedPlanets = [
  { name: 'Silicia', image: galaxy.planets.silicia },
  { name: 'Naiadi', image: galaxy.planets.naiadi },
  { name: 'Magmavia', image: galaxy.planets.magmavia },
  { name: 'Fertilia', image: galaxy.planets.fertilia },
  { name: 'Falàm', image: galaxy.planets.falam },
  { name: 'Galaxie perdue', image: galaxy.planets.lost },
] as const;

/**
 * Emblèmes utilisés comme repères de section. Ce sont des emblèmes d'équipes
 * du jeu ; ils ne désignent aucune rubrique du site, ils signalent seulement
 * qu'on lit une section du projet.
 */
export const sectionEmblems = {
  download: galaxy.emblems.goldWing,
  tutorial: galaxy.emblems.tealStar,
  news: galaxy.emblems.zigzag,
  about: galaxy.emblems.whiteLion,
  wiki: galaxy.emblems.fleurDeLis,
  faq: galaxy.emblems.darkDragon,
  games: galaxy.emblems.purpleWings,
  legal: galaxy.emblems.swordWings,
  sitemap: galaxy.emblems.tealStarWings,
  spirits: galaxy.emblems.goldPhoenix,
} as const;
