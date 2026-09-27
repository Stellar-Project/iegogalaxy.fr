export interface Credit {
  id: string;
  category: string;
  personName: string;
  task?: string;
  socialLink?: string;
  sortOrder: number;
}

export const credits: Credit[] = [
  {
    id: "rinzler-graphics",
    category: "Graphismes & Visuels",
    personName: "Rinzler",
    task: "Création du site internet",
    sortOrder: 0,
  },
  {
    id: "level10-logo",
    category: "Graphismes & Visuels",
    personName: "Level-10 Team",
    task: "Partage de leur Logo",
    sortOrder: 1,
  },
  {
    id: "gwen9p1-assets",
    category: "Graphismes & Visuels",
    personName: "gwen9p1",
    task: "Assets du jeu refait pour le site",
    sortOrder: 2,
  },
  {
    id: "kotei-project",
    category: "Anciens Traducteurs",
    personName: "Kotei Project",
    task: "Base technique, icônes et objets",
    sortOrder: 0,
  },
  {
    id: "mrfox4",
    category: "Anciens Traducteurs",
    personName: "MrFox4",
    task: "Techniques spéciales et totems",
    sortOrder: 1,
  },
  {
    id: "level5-thanks",
    category: "Remerciements Spéciaux",
    personName: "Level-5",
    task: "Pour avoir créé cette licence incroyable",
    sortOrder: 0,
  },
  {
    id: "community-thanks",
    category: "Remerciements Spéciaux",
    personName: "La Communauté",
    task: "Pour votre soutien indéfectible",
    sortOrder: 1,
  },
];

// Grouper les crédits par catégorie
export function getCreditsByCategory(): Record<string, Credit[]> {
  const grouped: Record<string, Credit[]> = {};

  credits.forEach(credit => {
    if (!grouped[credit.category]) {
      grouped[credit.category] = [];
    }
    grouped[credit.category].push(credit);
  });

  // Trier chaque groupe par sortOrder
  Object.keys(grouped).forEach(key => {
    grouped[key].sort((a, b) => a.sortOrder - b.sortOrder);
  });

  return grouped;
}
