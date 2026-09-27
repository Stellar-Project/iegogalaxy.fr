export interface Game {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl?: string;
  status?: string;
  releaseDate?: string;
  downloadUrl?: string;
  filePath?: string;
}

export const games: Game[] = [
  {
    id: "1",
    slug: "inazuma-eleven-go-galaxy-supernova",
    name: "Inazuma Eleven GO Galaxy: Supernova",
    description: "Le troisième opus de la saga GO sur Nintendo 3DS, traduit entièrement en français par le Stellar Project. Incarnez les meilleurs joueurs et partez pour une aventure galactique.",
    imageUrl: "/assets/pages/download/SN_Logo_HD.webp",
    status: "Disponible",
    releaseDate: "2024 - 2026",
    downloadUrl: "/telechargement",
  },
  {
    id: "2",
    slug: "inazuma-eleven-go-galaxy-big-bang",
    name: "Inazuma Eleven GO Galaxy: Big Bang",
    description: "Version jumelle de Supernova, comprenant ses propres équipes exclusives et défis, entièrement traduite en français.",
    imageUrl: "/assets/pages/download/BB_Logo_HD.webp",
    status: "Disponible",
    releaseDate: "2024 - 2026",
    downloadUrl: "/telechargement",
  },
  {
    id: "3",
    slug: "inazuma-eleven-chrono-stones",
    name: "Inazuma Eleven GO Chrono Stones",
    description: "Projet de support et documentation pour les outils de traduction et de modification de la version Chrono Stones.",
    imageUrl: "/assets/global/logo.webp",
    status: "Archive",
    releaseDate: "2023",
  },
];