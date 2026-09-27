export interface HeroBackground {
  id: string;
  imageUrl: string;
  sortOrder: number;
}

export const heroBackgrounds: HeroBackground[] = [
  {
    id: "hero-1",
    imageUrl: "/assets/global/bg/mainVisual_01.webp",
    sortOrder: 0,
  },
  {
    id: "hero-2",
    imageUrl: "/assets/global/bg/mainVisual_02.webp",
    sortOrder: 1,
  },
  {
    id: "hero-3",
    imageUrl: "/assets/global/bg/mainVisual_03.webp",
    sortOrder: 2,
  },
];

// Récupérer tous les backgrounds triés
export function getAllHeroBackgrounds(): HeroBackground[] {
  return [...heroBackgrounds].sort((a, b) => a.sortOrder - b.sortOrder);
}

// Récupérer un background aléatoire
export function getRandomHeroBackground(): HeroBackground {
  const random = Math.floor(Math.random() * heroBackgrounds.length);
  return heroBackgrounds[random];
}
