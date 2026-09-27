export interface Screenshot {
  id: string;
  imageUrl: string;
  sortOrder: number;
  published: boolean;
}

export const screenshots: Screenshot[] = [
  {
    id: "screenshot-1",
    imageUrl: "/assets/screenshots/Screenshots-1.webp",
    sortOrder: 0,
    published: true,
  },
  {
    id: "screenshot-2",
    imageUrl: "/assets/screenshots/Screenshots-2.webp",
    sortOrder: 1,
    published: true,
  },
  {
    id: "screenshot-3",
    imageUrl: "/assets/screenshots/Screenshots-3.webp",
    sortOrder: 2,
    published: true,
  },
  {
    id: "screenshot-4",
    imageUrl: "/assets/screenshots/Screenshots-4.webp",
    sortOrder: 3,
    published: true,
  },
  {
    id: "screenshot-5",
    imageUrl: "/assets/screenshots/Screenshots-5.webp",
    sortOrder: 4,
    published: true,
  },
];

// Récupérer les screenshots publiés
export function getPublishedScreenshots(): Screenshot[] {
  return screenshots
    .filter(s => s.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
