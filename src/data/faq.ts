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
    answer:
      "Pour installer le patch sur votre console, veuillez vous référer directement à la section Tutoriel du site qui détaille toutes les étapes pas à pas.",
    category: "Installation",
    sortOrder: 1,
    published: true,
  },
  {
    id: "emulator-compatibility",
    question: "Quels émulateurs sont compatibles avec le patch ?",
    answer:
      "Le patch est entièrement compatible avec Azahar Emulator sur PC et Android, en utilisant la méthode du dossier RomFS dans l'emplacement des mods du jeu.",
    category: "Installation",
    sortOrder: 2,
    published: true,
  },
  {
    id: "original-game-required",
    question: "Ai-je besoin du jeu original japonais pour jouer ?",
    answer:
      "Le patch nécessite une copie de la version japonaise d'Inazuma Eleven GO Galaxy (Supernova ou Big Bang), mais cela fonctionne aussi avec une ROM déjà patchée en anglais ou en espagnol. Attention en revanche à ne pas installer la mise à jour officielle du jeu, car cela empêcherait le patch de fonctionner.",
    category: "Général",
    sortOrder: 3,
    published: true,
  },
  {
    id: "save-compatibility",
    question:
      "Mes anciennes sauvegardes japonaises fonctionnent-elles avec le patch ?",
    answer:
      "Oui ! Le patch modifie uniquement les textes, les interfaces et les ressources graphiques, sans altérer la structure des fichiers de sauvegarde. Vos parties en cours resteront compatibles.",
    category: "Sauvegardes",
    sortOrder: 4,
    published: true,
  },
];

export function getPublishedFaq(): FaqItem[] {
  return faqItems
    .filter((item) => item.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFaqByCategory(): Record<string, FaqItem[]> {
  const grouped: Record<string, FaqItem[]> = {};

  faqItems
    .filter((item) => item.published)
    .forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });

  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => a.sortOrder - b.sortOrder);
  });

  return grouped;
}
