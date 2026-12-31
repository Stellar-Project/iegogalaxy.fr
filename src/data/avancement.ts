/**
 * Avancement de la traduction française, mesuré sur les fichiers du jeu.
 *
 * Méthode : les archives du patch sont ouvertes, toutes les chaînes de texte en
 * sont extraites et classées par langue. Le pourcentage rapporte ce qui est
 * traduit en français à l'ensemble du texte à traduire.
 *
 * Sont exclus du calcul les textes qui ne doivent pas être traduits : textes
 * provisoires laissés par les développeurs, descriptions internes des équipes.
 *
 * Ces chiffres sont mesurés, pas estimés. Dernière mesure : 31 décembre 2026.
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
  pourcentage: 10.1,
  traduites: 2251,
  aTraduire: 22359,
  exclues: 215,
  domaines: [
    { nom: 'Histoire — cinématiques', traduites: 185, aTraduire: 339 },
    { nom: 'Menus et textes système', traduites: 575, aTraduire: 4235 },
    { nom: 'Dialogues des personnages', traduites: 1362, aTraduire: 16110 },
    { nom: 'Histoire — scénarios', traduites: 129, aTraduire: 1675 },
  ],
  images: {
    total: 9989,
    avecTexte: 727,
    traduites: 707,
  },
  methode:
    'Les archives du patch sont ouvertes et toutes leurs chaînes de texte sont extraites puis classées par langue. Sont écartés du calcul les textes qui ne doivent pas être traduits : textes provisoires laissés par les développeurs et descriptions internes des équipes.',
};
