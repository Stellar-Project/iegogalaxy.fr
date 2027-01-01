/**
 * Avancement de la traduction française, mesuré sur les fichiers du jeu.
 *
 * Méthode : les archives du patch sont ouvertes, toutes les chaînes de texte en
 * sont extraites et classées par langue. Trois lectures sont données, parce
 * qu'elles répondent à trois questions différentes — et qu'elles sont vraies
 * toutes les trois :
 *
 *  1. La part du texte contenu dans les archives du jeu qui est en français.
 *  2. La part du travail accompli par la traduction anglaise qui est faite en
 *     français — deux équipes de traduction comparées l'une à l'autre.
 *  3. La part du texte réellement affiché en jeu qui est en français.
 *
 * Sur la troisième lecture. Les archives du jeu contiennent du texte qui n'est
 * jamais montré au joueur : dans les cartes, par exemple, les répliques des
 * personnages existent une fois par chapitre, y compris pour des chapitres où
 * la carte n'est pas visitée. Les textes restés en japonais sont, pour
 * l'essentiel, de ceux-là — la traduction ne les a pas traités parce qu'ils ne
 * s'affichent pas. Cette lecture écarte donc les fichiers où aucune phrase n'a
 * été traduite, et ne compte que les autres. Le détail du calcul est donné dans
 * `texteEnJeu` et dans la note affichée en bas de la section.
 *
 * Sont exclus des trois lectures les textes qui ne doivent pas être traduits :
 * textes provisoires laissés par les développeurs, descriptions internes des
 * équipes.
 *
 * Ces chiffres sont mesurés, pas estimés. Dernière mesure : 1er janvier 2027,
 * sur le patch français v2.0 et la traduction anglaise du Level-10 Team.
 */

export interface DomaineAvancement {
  /** Nom du domaine, tel qu'affiché. */
  nom: string;
  /** Phrases traduites en français. */
  traduites: number;
  /** Phrases à traduire dans ce domaine. */
  aTraduire: number;
}

/** Troisième lecture : la part du texte réellement affiché en jeu. */
export interface TexteEnJeu {
  /** Part de ce texte qui est en français, en pourcentage. */
  pourcentage: number;
  /** Phrases traduites, dans les fichiers retenus. */
  traduites: number;
  /** Total des phrases, dans les fichiers retenus. */
  aTraduire: number;
  /** Fichiers retenus : ceux qui contiennent au moins une phrase traduite. */
  fichiersRetenus: number;
  /** Fichiers de texte présents dans les archives. */
  fichiersTotal: number;
}

export interface EtatTraduction {
  /** Date de la mesure, affichée telle quelle. */
  mesureeLe: string;
  /** Part du texte des archives du jeu traduite en français, en pourcentage. */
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
  /** Troisième lecture : le texte réellement affiché en jeu. */
  texteEnJeu: TexteEnJeu;
  /** Comment la mesure a été faite, affiché en note. */
  methode: string;
}

export const avancement: EtatTraduction = {
  mesureeLe: '1er janvier 2027',
  pourcentage: 18.5,
  partAnglais: 51.5,
  traduites: 4496,
  aTraduire: 24308,
  exclues: 215,
  domaines: [
    { nom: 'Histoire — cinématiques', traduites: 191, aTraduire: 362 },
    { nom: 'Menus et textes système', traduites: 888, aTraduire: 4963 },
    { nom: 'Dialogues des personnages', traduites: 3081, aTraduire: 17126 },
    { nom: 'Histoire — scénarios', traduites: 336, aTraduire: 1857 },
  ],
  images: {
    total: 9989,
    avecTexte: 727,
    traduites: 707,
  },
  texteEnJeu: {
    pourcentage: 54.4,
    traduites: 4496,
    aTraduire: 8258,
    fichiersRetenus: 828,
    fichiersTotal: 2752,
  },
  methode:
    "Les archives du patch sont ouvertes et toutes leurs chaînes de texte sont extraites puis classées par langue. Sont écartés du calcul les textes qui ne doivent pas être traduits : textes provisoires laissés par les développeurs et descriptions internes des équipes. La troisième lecture ne retient que les fichiers contenant au moins une phrase traduite — les autres n'ont jamais été traduits parce que leur texte n'est pas affiché en jeu. Les images à texte incrusté sont celles des noms de techniques, d'avatars et de personnages.",
};
