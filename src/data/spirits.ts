/**
 * Illustrations d'Esprits (esprits guerriers / totems) extraites des
 * archives du jeu : 56 images 512×512 avec transparence,
 * `public/assets/spirits/spirit-01.webp` … `spirit-56.webp`.
 *
 * Les fichiers ne portent pas les noms des créatures : on n'en invente aucun.
 * Une illustration est donc toujours décrite par ce qu'elle est — « Esprit
 * guerrier du jeu » — et jamais par un nom supposé.
 *
 * Politique d'usage (refonte « galaxie ») : les 56 illustrations restent
 * dans `public/assets/spirits/`, aucune n'est supprimée, mais le site n'en
 * affiche plus qu'une seule, ponctuelle et justifiée : l'encadré « Les
 * Esprits guerriers » de la page d'accueil, à l'endroit où le wiki
 * annoncera leur documentation. Aucune frise, aucune vignette de bannière,
 * aucun en-tête de page n'utilise plus d'Esprit.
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

/**
 * Le seul Esprit affiché par le site : l'illustration n° 18, posée dans
 * l'encadré « Les Esprits guerriers » de l'accueil.
 */
export const featuredSpirit = 18;
