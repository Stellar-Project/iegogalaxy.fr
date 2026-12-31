/**
 * Avancement réel de la traduction, mesuré sur les fichiers du jeu.
 *
 * Méthode : le patch français est construit à partir du patch anglais, qui est
 * lui-même une traduction complète du jeu. On extrait les chaînes de texte des
 * deux patchs, on les classe par langue (française, anglaise, japonaise), et on
 * rapporte le travail fait en français à ce que l'anglais a traduit.
 *
 * Ces chiffres sont mesurés, pas estimés. Le script qui les produit est
 * `avancement-reel.py` dans l'espace d'outillage du patch.
 *
 * Dernière mesure : 31 décembre 2026, sur la ROM patchée en anglais (Big Bang,
 * 22 novembre 2020) et le patch français courant.
 */

export interface DomaineAvancement {
  /** Nom du domaine, tel qu'affiché. */
  nom: string;
  /** Phrases traduites par le patch anglais (référence). */
  anglais: number;
  /** Phrases traduites en français. */
  francais: number;
}

export interface EtatTraduction {
  /** Date de la mesure, affichée telle quelle. */
  mesureeLe: string;
  /** Part du travail de l'anglais accomplie en français, en pourcentage. */
  partAnglais: number;
  /** Répartition des phrases du patch français, en pourcentages. */
  repartition: { francaises: number; anglaises: number; japonaises: number };
  /** Totaux bruts. */
  totaux: {
    phrasesFrancaises: number;
    phrasesAnglaises: number;
    phrasesJaponaises: number;
    totalPhrases: number;
    traduitesParAnglais: number;
  };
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
  partAnglais: 31.1,
  repartition: { francaises: 10.0, anglaises: 27.9, japonaises: 62.2 },
  totaux: {
    phrasesFrancaises: 2251,
    phrasesAnglaises: 6291,
    phrasesJaponaises: 14032,
    totalPhrases: 22574,
    traduitesParAnglais: 7248,
  },
  domaines: [
    { nom: 'Histoire — cinématiques', anglais: 306, francais: 185 },
    { nom: 'Dialogues des personnages', anglais: 2851, francais: 1362 },
    { nom: 'Menus et textes système', anglais: 3084, francais: 575 },
    { nom: 'Histoire — scénarios', anglais: 1007, francais: 129 },
  ],
  images: {
    total: 9989,
    avecTexte: 727,
    traduites: 707,
  },
  methode:
    'Les chiffres sont mesurés sur les fichiers du jeu : les chaînes de texte du patch français et du patch anglais sont extraites puis classées par langue. Le pourcentage rapporte ce que le français a traduit à ce que l’anglais a traduit.',
};
