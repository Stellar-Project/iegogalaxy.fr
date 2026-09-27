import { getLatestPatch } from './patches';

export interface SiteConfig {
  // Informations du patch affiché sur le site
  patchVersion: string;
  patchDate: string;
  patchSize: string;
  supernovaLink?: string;
  bigbangLink?: string;
  supernovaRomLink?: string;
  bigbangRomLink?: string;
  supernovaRomSize?: string;
  bigbangRomSize?: string;
  
  // Affichage des sections
  showPatch: boolean;
  showRom: boolean;
  showScreenshots: boolean;
  showFaq: boolean;
  showBlog: boolean;
  
  // Métadonnées du site
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  ogImage?: string;
  
  // Réseaux sociaux
  social: {
    discord?: string;
    twitter?: string;
    youtube?: string;
  };
}

// Configuration par défaut du site
// Cette valeur peut être surchargée pour des besoins spécifiques
export const siteConfig: SiteConfig = (() => {
  const latestPatch = getLatestPatch();
  
  return {
    // Récupération automatique depuis la dernière version de patch
    patchVersion: latestPatch?.version ?? "1.0",
    patchDate: latestPatch?.date ?? "28 Juin 2024",
    patchSize: latestPatch?.size ?? "1,08 Go",
    supernovaLink: latestPatch?.supernovaLink,
    bigbangLink: latestPatch?.bigbangLink,
    supernovaRomLink: latestPatch?.supernovaRomLink,
    bigbangRomLink: latestPatch?.bigbangRomLink,
    supernovaRomSize: latestPatch?.supernovaRomSize,
    bigbangRomSize: latestPatch?.bigbangRomSize,
    
    // Sections visibles
    showPatch: true,
    showRom: false,
    showScreenshots: true,
    showFaq: true,
    showBlog: true,
    
    // Métadonnées
    siteName: "Inazuma Eleven GO Galaxy - Stellar Project",
    siteDescription: "Projet de traduction française d'Inazuma Eleven GO Galaxy",
    siteUrl: "https://iegogalaxy.fr",
    ogImage: "/assets/og-image.jpg",
    
    // Réseaux sociaux (à compléter selon les vrais liens)
    social: {
      discord: "#",
      twitter: "#",
      youtube: "#",
    },
  };
})();
