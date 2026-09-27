export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  published: boolean;
}

export const faqItems: FaqItem[] = [
  {
    id: "install-patch-3ds",
    question: "Comment installer le patch sur une Nintendo 3DS modifiée ?",
    answer: "Pour installer le patch sur une vraie 3DS, vous devez utiliser Luma3DS avec l'option 'Enable game patching' activée. Copiez le dossier 'luma/titles/<TITLE_ID>/' fourni dans l'archive du patch directement à la racine de votre carte SD.",
    category: "Installation",
    sortOrder: 1,
    published: true,
  },
  {
    id: "emulator-compatibility",
    question: "Quels émulateurs sont compatibles avec le patch ?",
    answer: "Le patch est entièrement compatible avec Citra (Nightly/Canary) ainsi qu'avec Azahar Emulator sur PC et Android, en utilisant la méthode du dossier RomFS dans l'emplacement des mods du jeu.",
    category: "Installation",
    sortOrder: 2,
    published: true,
  },
  {
    id: "original-game-required",
    question: "Ai-je besoin du jeu original japonais pour jouer ?",
    answer: "Oui, absolument. Le patch de traduction française nécessite une copie légitime (ROM brute au format .3ds/.cia ou un dump de votre cartouche originale) de la version japonaise d'Inazuma Eleven GO Galaxy (Supernova ou Big Bang).",
    category: "Général",
    sortOrder: 3,
    published: true,
  },
  {
    id: "save-compatibility",
    question: "Mes anciennes sauvegardes japonaises fonctionnent-elles avec le patch ?",
    answer: "Oui ! Le patch modifie uniquement les textes, les interfaces et les ressources graphiques, sans altérer la structure des fichiers de sauvegarde. Vos parties en cours resteront compatibles.",
    category: "Sauvegardes",
    sortOrder: 4,
    published: true,
  },
  {
    id: "contribution-translation",
    question: "Puis-je participer à la traduction ou signaler des coquilles ?",
    answer: "Bien sûr ! Le projet est open-source et communautaire. Vous pouvez nous rejoindre directement sur notre serveur Discord officiel ou nous contacter par e-mail pour signaler des fautes d'orthographe ou proposer votre aide.",
    category: "Communauté",
    sortOrder: 5,
    published: true,
  },
];

// Récupérer les FAQ publiées
export function getPublishedFaq(): FaqItem[] {
  return faqItems
    .filter(item => item.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

// Récupérer les FAQ par catégorie
export function getFaqByCategory(): Record<string, FaqItem[]> {
  const grouped: Record<string, FaqItem[]> = {};

  faqItems
    .filter(item => item.published)
    .forEach(item => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });

  // Trier chaque groupe par sortOrder
  Object.keys(grouped).forEach(key => {
    grouped[key].sort((a, b) => a.sortOrder - b.sortOrder);
  });

  return grouped;
}