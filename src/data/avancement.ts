/**
 * Avancement de la traduction française, mesuré sur les fichiers du jeu.
 *
 * Méthode : les archives du patch sont ouvertes, toutes les chaînes de texte en
 * sont extraites et classées par langue. Deux lectures sont données, parce
 * qu'elles répondent à deux questions différentes — et qu'elles sont vraies
 * toutes les deux :
 *
 *  1. La part du texte du jeu qui est en français.
 *  2. La part du travail accompli par la traduction anglaise qui est faite en
 *     français — deux équipes de traduction comparées l'une à l'autre.
 *
 * Sont exclus du calcul les textes qui ne doivent pas être traduits : textes
 * provisoires laissés par les développeurs, descriptions internes des équipes.
 *
 * Ces chiffres sont mesurés, pas estimés. Dernière mesure : 31 décembre 2026,
 * sur le patch français courant et la traduction anglaise du Level-10 Team.
 */

export interface DomaineAvancement {
  /** Nom du domaine, tel qu'affiché. */
  nom: string;
  /** Phrases traduites en français. */
  traduites: number;
  /** Phrases à traduire dans ce domaine. */
  aTraduire: number;
}

export interface EtatTraduction {
  /** Date de la mesure, affichée telle quelle. */
  mesureeLe: string;
  /** Part du texte du jeu traduite en français, en pourcentage. */
  pourcentage: number;
  /** Part du travail de la traduction anglaise accomplie en français. */
  partAnglais: number;
  /** Totaux bruts. */
  traduites: number;
  aTraduire: number;
  /** Phrases écartées du calcul car elles ne doivent pas être traduites. */
  exclues: number;
  /** Détail par domaine. */
  domaines: DomaineAvancement[];
  /** Images à texte incrusté. */
  images: {
    total: number;
    avecTexte: number;
    traduites: number;
  };
  /** Comment la mesure a été faite, affiché en note. */
  methode: string;
}

export const avancement: EtatTraduction = {
  mesureeLe: '31 décembre 2026',
  pourcentage: 11.0,
  partAnglais: 30.6,
  traduites: 2616,
  aTraduire: 23711,
  exclues: 215,
  domaines: [
    { nom: 'Histoire — cinématiques', traduites: 191, aTraduire: 362 },
    { nom: 'Menus et textes système', traduites: 868, aTraduire: 4947 },
    { nom: 'Dialogues des personnages', traduites: 1401, aTraduire: 16567 },
    { nom: 'Histoire — scénarios', traduites: 156, aTraduire: 1835 },
  ],
  images: {
    total: 9989,
    avecTexte: 727,
    traduites: 707,
  },
  methode:
    'Les archives du patch sont ouvertes et toutes leurs chaînes de texte sont extraites puis classées par langue. Sont écartés du calcul les textes qui ne doivent pas être traduits : textes provisoires laissés par les développeurs et descriptions internes des équipes.',
};
