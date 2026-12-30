/**
 * Illustrations d'Esprits (esprits guerriers / totems) extraites des
 * archives du jeu : 56 images 512×512 avec transparence,
 * `public/assets/spirits/spirit-01.webp` … `spirit-56.webp`.
 *
 * Les fichiers ne portent pas les noms des créatures : on n'en invente aucun.
 * Une illustration est donc toujours décrite par ce qu'elle est — « Esprit
 * guerrier du jeu » — et jamais par un nom supposé.
 *
 * Les sélections ci-dessous ne sont que des choix de mise en page (quel
 * visuel accompagne quelle bannière) : ce sont des « vignettes », pas des
 * illustrations officielles de chaque rubrique.
 */

export const spiritTotal = 56;

export function spiritUrl(n: number): string {
  return `/assets/spirits/spirit-${String(n).padStart(2, '0')}.webp`;
}

export function spiritRange(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** Texte alternatif commun à toutes les illustrations. */
export const spiritAlt = 'Illustration d’un esprit guerrier d’Inazuma Eleven GO Galaxy';

/** Esprits mis en avant dans le bandeau défilant et sur l'accueil. */
export const featuredSpirits: number[] = [
  1, 5, 13, 3, 8, 12, 18, 21, 28, 29, 31, 37, 40, 42, 49, 55,
];

/** Sélection de l'accueil : 18 illustrations, dans l'ordre d'affichage. */
export const homeSpirits: number[] = [
  1, 5, 13, 3, 21, 31, 8, 12, 29, 37, 40, 49, 18, 28, 42, 55, 26, 46,
];

/** Vignettes décoratives posées dans les bannières. */
export const bannerSpirits = {
  download: 55,
  tutorial: 49,
  spirits: 37,
  wiki: 42,
  faq: 31,
  about: 1,
  team: 29,
  news: 12,
  games: 3,
  legacy: 8,
} as const;

/** Vignettes des pages secondaires (en-têtes et états vides). */
export const pageSpirits = {
  telechargement: 55,
  tutoriel: 49,
  actualites: 12,
  article: 18,
  apropos: 1,
  faq: 31,
  wiki: 42,
  jeux: 3,
  mentions: 13,
  plan: 8,
  notFound: 46,
} as const;
