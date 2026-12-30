// Préparation des visuels dérivés utilisés par la mise en page « portail ».
//
//   node scripts/build-art.mjs
//
// Rien n'est supprimé ni modifié dans les assets d'origine : les fichiers
// produits sont écrits dans public/assets/global/art/. Le script a besoin
// d'ImageMagick 7 (`magick`) et de la police Barlow Condensed installée sur
// la machine pour les légendes des bannières composées.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', 'assets', ...p);
const out = (...p) => pub('global', 'art', ...p);

mkdirSync(out(), { recursive: true });

const magick = (...args) => {
  try {
    execFileSync('magick', args, { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (error) {
    process.stderr.write(String(error.stderr ?? error.message));
    process.exit(1);
  }
};
const webp = ['-quality', '88', '-define', 'webp:alpha-quality=100'];

const WORK = mkdtempSync(path.join(tmpdir(), 'iegogalaxy-art-'));
const tmp = (name) => path.join(WORK, `${name}.png`);

/* ------------------------------------------------------------------ */
/* Logos : marge transparente retirée                                  */
/* ------------------------------------------------------------------ */

magick(pub('pages/home/SN_BB_Logo_HD.webp'), '-crop', '1044x678+438+22', '+repage', ...webp, out('logo-sn-bb.webp'));
magick(pub('pages/download/SN_Logo_HD.webp'), '-crop', '852x676+506+26', '+repage', ...webp, out('logo-supernova.webp'));
magick(pub('pages/download/BB_Logo_HD.webp'), '-crop', '852x680+506+24', '+repage', ...webp, out('logo-bigbang.webp'));

/* ------------------------------------------------------------------ */
/* Héros : key art large et cadrage étroit                              */
/* ------------------------------------------------------------------ */

// Key art large (Big Bang à gauche, Supernova à droite), légèrement désaturé
// pour s'accorder à la palette papier / encre / ambre.
magick(
  pub('global/bg/mainVisual_01.webp'),
  '-resize', '1500x',
  '-modulate', '94,84,100',
  out('hero.webp'),
);
// Écrans étroits : moitié droite du key art (partie « Supernova »), cadrée en haut.
magick(
  pub('global/bg/mainVisual_01.webp'),
  '-crop', '696x583+704+0', '+repage',
  '-resize', '1100x',
  '-modulate', '94,84,100',
  out('hero-mobile.webp'),
);
// Vignettes des deux versions : demi gauche (Big Bang) et demi droite (Supernova).
magick(pub('global/bg/mainVisual_01.webp'), '-crop', '704x583+0+0', '+repage', '-resize', '520x', '-modulate', '96,88,100', '-quality', '86', out('version-bigbang.webp'));
magick(pub('global/bg/mainVisual_01.webp'), '-crop', '696x583+704+0', '+repage', '-resize', '520x', '-modulate', '96,88,100', '-quality', '86', out('version-supernova.webp'));

// Visuels des sections immersives : key art plein cadre, assombri pour laisser
// la place à la pastille de titre et au panneau de texte.
magick(
  pub('global/bg/mainVisual_02.webp'),
  '-resize', '1680x',
  '-modulate', '92,86,100',
  '-fill', 'rgba(9,8,7,0.22)', '-colorize', '0.22',
  '-quality', '84',
  out('visuel-02.webp'),
);
// Groupe de personnages : recadrage sur les visages, assez de largeur pour le plein cadre.
magick(
  pub('global/bg/mainVisual_03.webp'),
  '-crop', '1040x684+94+0', '+repage',
  '-resize', '1680x',
  '-modulate', '92,86,100',
  '-fill', 'rgba(9,8,7,0.22)', '-colorize', '0.22',
  '-quality', '84',
  out('visuel-03.webp'),
);

/* ------------------------------------------------------------------ */
/* Captures d'écran recadrées sur l'écran supérieur de la console      */
/* ------------------------------------------------------------------ */

const crops = [
  ['screenshots/menu_supernova.webp', '785x394+0+0', 'jeu-menu-principal.webp'],
  ['screenshots/Screenshots-14.webp', null, 'jeu-but.webp'],
  ['screenshots/Screenshots-15.webp', '1134x395+0+273', 'jeu-exploration.webp'],
  ['screenshots/Screenshots-9.webp', '1127x676+0+0', 'jeu-titre-supernova.webp'],
  ['screenshots/Screenshots-10.webp', '1130x682+0+0', 'jeu-titre-bigbang.webp'],
  ['screenshots/Screenshots-4.webp', '801x482+0+0', 'jeu-match.webp'],
  ['screenshots/Screenshots-2.webp', '803x482+0+0', 'jeu-equipe.webp'],
  ['screenshots/Screenshots-7.webp', '1127x682+0+0', 'jeu-techniques.webp'],
  ['screenshots/Screenshots-8.webp', '1134x682+0+0', 'jeu-commandes.webp'],
  ['screenshots/Screenshots-6.webp', '1132x680+0+0', 'jeu-statistiques.webp'],
  ['screenshots/Screenshots-12.webp', '1138x684+0+0', 'jeu-terrain.webp'],
  ['screenshots/Screenshots-13.webp', '1139x684+0+0', 'jeu-objectif.webp'],
];
for (const [src, crop, dest] of crops) {
  magick(pub(src), ...(crop ? ['-crop', crop, '+repage'] : []), '-resize', '1000x', '-quality', '86', out(dest));
}

/* ------------------------------------------------------------------ */
/* Pictogramme de plateforme : console 3DS détourée de son fond        */
/* ------------------------------------------------------------------ */

magick(
  pub('icons/3ds-logo.webp'), '-alpha', 'set', '-fuzz', '9%', '-fill', 'none', '-draw', 'alpha 12,12 floodfill',
  '-fuzz', '0%', '-channel', 'A', '-morphology', 'Erode', 'Square:1', '+channel',
  '-crop', '322x392+32+4', '+repage', '-resize', 'x160', ...webp,
  out('nintendo-3ds.webp'),
);

/* ------------------------------------------------------------------ */
/* Bannières composées : fond tiré du jeu + illustration d'Esprit      */
/*                                                                     */
/* Légende facultative : elle ne fait que nommer la nature du visuel   */
/* (« capture d'écran ») ou une destination du site.                   */
/* ------------------------------------------------------------------ */

const W = 1560;
const H = 320;
// Légendes : la police du site (Barlow Condensed, hébergée dans public/fonts).
const CAPTION_FONT = process.env.CAPTION_FONT ?? 'DejaVu-Sans-Condensed-Bold';

function spiritTrimmed(n, height, name) {
  const dest = tmp(name);
  magick(pub(`spirits/spirit-${String(n).padStart(2, '0')}.webp`), '-alpha', 'set', '-fuzz', '2%', '-trim', '+repage', '-resize', `x${height}`, dest);
  return dest;
}

/**
 * @param {object} o
 * @param {string} o.dest      nom du fichier produit
 * @param {string} o.bg        image de fond (chemin relatif à public/assets)
 * @param {string|null} o.bgCrop  recadrage du fond avant mise à l'échelle
 * @param {number} o.focusX    point d'intérêt horizontal du fond (0–1)
 * @param {number} o.spirit    numéro de l'Esprit posé sur la bannière
 * @param {string} o.tint      teinte du fond (encre ou ambre)
 * @param {string} [o.caption] légende posée en bas à gauche
 */
function compose({ dest, bg, bgCrop = null, focusX = 0.5, spirit, tint = '#12100e', tintMix = 0.34, caption, spiritHeight = 286 }) {
  // 1. Fond : recadré puis ajusté en « cover » dans W×H, point d'intérêt
  //    horizontal réglable, légèrement désaturé et teinté d'encre.
  const bgFile = tmp(`${dest}-bg`);
  magick(
    pub(bg),
    ...(bgCrop ? ['-crop', bgCrop, '+repage'] : []),
    '-resize', `${W}x${H}^`,
    '-gravity', focusX < 0.34 ? 'West' : focusX > 0.66 ? 'East' : 'Center',
    '-extent', `${W}x${H}`,
    '-fill', tint, '-colorize', String(tintMix),
    '-modulate', '96,78,100',
    '-fill', 'rgba(9,8,7,0.28)', '-colorize', '0.28',
    bgFile,
  );

  // 2. Illustration d'Esprit : détourée au plus près, posée à droite, avec ombre portée.
  const spiritFile = tmp(`${dest}-spirit`);
  magick(
    pub(`spirits/spirit-${String(spirit).padStart(2, '0')}.webp`),
    '-alpha', 'set', '-fuzz', '2%', '-trim', '+repage', '-resize', `x${spiritHeight}`,
    '-bordercolor', 'none', '-border', '24',
    '(', '+clone', '-background', 'rgba(0,0,0,0)', '-shadow', '55x7+0+7', ')',
    '+swap', '-background', 'none', '-layers', 'merge', '+repage',
    spiritFile,
  );

  // 3. Composition : fond + voile sombre à gauche pour la lisibilité + Esprit.
  const veil = tmp(`${dest}-veil`);
  magick(
    '-size', `${W}x${H}`, 'xc:none',
    '-fill', 'rgba(9,8,7,0.82)', '-draw', `rectangle 0,0 ${Math.round(W * 0.4)},${H}`,
    '-fill', 'rgba(9,8,7,0.34)', '-draw', `rectangle ${Math.round(W * 0.4)},0 ${Math.round(W * 0.58)},${H}`,
    '-blur', '0x46',
    veil,
  );

  const args = [bgFile, veil, '-compose', 'Over', '-composite', '-gravity', 'East', '-compose', 'Over', spiritFile, '-geometry', '+34+0', '-composite'];

  // 4. Légende facultative : pastille d'ambre inclinée, en bas à gauche.
  if (caption) {
    const label = tmp(`${dest}-label`);
    magick('-background', 'none', '-font', CAPTION_FONT, '-pointsize', '30', '-fill', '#12100e', `label:${caption.toUpperCase()}`, '-trim', '+repage', '-bordercolor', 'none', '-border', '2', label);
    const width = Number(execFileSync('magick', ['identify', '-format', '%w', label]).toString());
    const plateW = width + 62;
    const plate = tmp(`${dest}-plate`);
    magick('-size', `${plateW}x54`, 'xc:none', '-fill', '#b4791f', '-draw', `polygon 16,0 ${plateW},0 ${plateW - 16},54 0,54`, label, '-gravity', 'West', '-geometry', '+30+1', '-compose', 'Over', '-composite', plate);
    args.push('-gravity', 'SouthWest', plate, '-geometry', '+34+24', '-composite');
  }

  magick(...args, '-quality', '86', out(dest));
  if (process.env.ART_DEBUG) execFileSync('magick', [bgFile, '-resize', '600x', `/tmp/opencode/vrwork/dbg-${dest.replace('.webp', '')}-bg.png`]);
  console.log('  ✓', dest);
}

compose({ dest: 'bandeau-telechargement.webp', bg: 'screenshots/Screenshots-4.webp', bgCrop: '801x482+0+0', focusX: 0.5, spirit: 55, caption: 'Fiche de joueur' });
compose({ dest: 'bandeau-tutoriel.webp', bg: 'screenshots/menu_supernova.webp', bgCrop: '785x394+0+0', focusX: 0.4, spirit: 49, caption: 'Écran-titre Supernova' });
compose({ dest: 'bandeau-esprits.webp', bg: 'global/bg/bg_repeat.webp', focusX: 0.5, spirit: 37, tint: '#8a5a12', tintMix: 0.5 });
compose({ dest: 'bandeau-wiki.webp', bg: 'screenshots/Screenshots-2.webp', bgCrop: '803x482+0+0', focusX: 0.3, spirit: 42, caption: 'Écran-titre Big Bang' });
compose({ dest: 'bandeau-faq.webp', bg: 'screenshots/Screenshots-12.webp', bgCrop: '1138x684+0+0', focusX: 0.5, spirit: 31, caption: 'Conditions de victoire' });
compose({ dest: 'bandeau-actualites.webp', bg: 'screenshots/Screenshots-13.webp', bgCrop: '1139x684+0+0', focusX: 0.5, spirit: 12, caption: 'Capture d’écran du jeu' });
compose({ dest: 'bandeau-equipe.webp', bg: 'global/bg/mainVisual_03.webp', focusX: 0.5, spirit: 29, tintMix: 0.5 });
compose({ dest: 'bandeau-jeux.webp', bg: 'screenshots/Screenshots-14.webp', focusX: 0.5, spirit: 3, caption: 'But !' });

console.log('\nVisuels dérivés → public/assets/global/art/');
