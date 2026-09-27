export interface WikiTool {
  id: string;
  name: string;
  description: string;
  imagePath?: string;
  link?: string;
  tags: string[];
  sortOrder: number;
}

export const wikiTools: WikiTool[] = [
  {
    id: "kuriimu1",
    name: "Kuriimu1",
    description: "Outil d'édition de fichiers de jeux Nintendo 3DS. Permet d'extraire, modifier et réimporter les textes, images et autres ressources des jeux Inazuma Eleven.",
    imagePath: "/assets/pages/wiki/kuriimu2.webp",
    link: "/wiki/kuriimu1",
    tags: ["3DS", "éditeur", "texte", "bannière"],
    sortOrder: 0,
  },
];

// Récupérer tous les outils triés
export function getAllTools(): WikiTool[] {
  return [...wikiTools].sort((a, b) => a.sortOrder - b.sortOrder);
}

// Récupérer un outil par ID
export function getToolById(id: string): WikiTool | undefined {
  return wikiTools.find(tool => tool.id === id);
}

// Rechercher des outils par tag
export function getToolsByTag(tag: string): WikiTool[] {
  return wikiTools.filter(tool => 
    tool.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
  );
}
