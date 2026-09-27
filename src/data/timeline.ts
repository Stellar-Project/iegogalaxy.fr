export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  sortOrder: number;
}

export const timeline: TimelineEvent[] = [
  {
    id: "jan-2024",
    date: "Janvier 2024",
    title: "Lancement du Projet",
    description: "Début de l'aventure et analyse des fichiers du jeu.",
    sortOrder: 0,
  },
  {
    id: "jun-2024",
    date: "Juin 2024",
    title: "Première version du patch",
    description: "Sortie de la première version jouable pour tous.",
    sortOrder: 1,
  },
  {
    id: "sep-2024",
    date: "Septembre 2024",
    title: "Pause du Projet",
    description: "Mise en pause du projet due à des raisons personnelles.",
    sortOrder: 2,
  },
  {
    id: "dec-2025",
    date: "Décembre 2025",
    title: "Reprise du Projet",
    description: "Reprise du projet suite à la pause.",
    sortOrder: 3,
  },
];

// Récupérer la timeline triée
export function getTimeline(): TimelineEvent[] {
  return [...timeline].sort((a, b) => a.sortOrder - b.sortOrder);
}
