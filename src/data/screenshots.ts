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
  {
    id: "screenshot-6",
    imageUrl: "/assets/screenshots/Screenshots-6.webp",
    sortOrder: 5,
    published: true,
  },
  {
    id: "screenshot-7",
    imageUrl: "/assets/screenshots/Screenshots-7.webp",
    sortOrder: 6,
    published: true,
  },
  {
    id: "screenshot-8",
    imageUrl: "/assets/screenshots/Screenshots-8.webp",
    sortOrder: 7,
    published: true,
  },
  {
    id: "screenshot-9",
    imageUrl: "/assets/screenshots/Screenshots-9.webp",
    sortOrder: 8,
    published: true,
  },
  {
    id: "screenshot-10",
    imageUrl: "/assets/screenshots/Screenshots-10.webp",
    sortOrder: 9,
    published: true,
  },
  {
    id: "screenshot-11",
    imageUrl: "/assets/screenshots/Screenshots-11.webp",
    sortOrder: 10,
    published: true,
  },
  {
    id: "screenshot-12",
    imageUrl: "/assets/screenshots/Screenshots-12.webp",
    sortOrder: 11,
    published: true,
  },
  {
    id: "screenshot-13",
    imageUrl: "/assets/screenshots/Screenshots-13.webp",
    sortOrder: 12,
    published: true,
  },
  {
    id: "screenshot-14",
    imageUrl: "/assets/screenshots/Screenshots-14.webp",
    sortOrder: 13,
    published: true,
  },
  {
    id: "screenshot-15",
    imageUrl: "/assets/screenshots/Screenshots-15.webp",
    sortOrder: 14,
    published: true,
  },
];

export function getPublishedScreenshots(): Screenshot[] {
  return screenshots
    .filter(s => s.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
