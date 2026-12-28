import { getLatestPatch } from './patches';

export interface SiteConfig {
  patchVersion: string;
  patchDate: string;
  patchSize: string;
  supernovaLink?: string;
  bigbangLink?: string;
  supernovaRomLink?: string;
  bigbangRomLink?: string;
  supernovaRomSize?: string;
  bigbangRomSize?: string;
  
  showPatch: boolean;
  showRom: boolean;
  showScreenshots: boolean;
  showFaq: boolean;
  showBlog: boolean;
  
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  ogImage?: string;
  
  social: {
    discord?: string;
    twitter?: string;
    github?: string;
    youtube?: string;
    rss?: string;
  };
}

export const siteConfig: SiteConfig = (() => {
  const latestPatch = getLatestPatch();
  
  return {
    patchVersion: latestPatch?.version ?? "1.0",
    patchDate: latestPatch?.date ?? "28 Juin 2024",
    patchSize: latestPatch?.size ?? "1,08 Go",
    supernovaLink: latestPatch?.supernovaLink,
    bigbangLink: latestPatch?.bigbangLink,
    supernovaRomLink: latestPatch?.supernovaRomLink,
    bigbangRomLink: latestPatch?.bigbangRomLink,
    supernovaRomSize: latestPatch?.supernovaRomSize,
    bigbangRomSize: latestPatch?.bigbangRomSize,
    
    showPatch: true,
    showRom: false,
    showScreenshots: true,
    showFaq: true,
    showBlog: true,
    
    siteName: "Inazuma Eleven GO Galaxy - Stellar Project",
    siteDescription: "Projet de traduction française d'Inazuma Eleven GO Galaxy",
    siteUrl: "https://iegogalaxy.fr",
    ogImage: "/assets/global/og-image.jpg",
    
    social: {
      discord: "https://discord.gg/stellarproject",
      twitter: "https://x.com/INEGGSNBBFR",
      github: "https://github.com/Stellar-Project",
      youtube: "https://www.youtube.com/channel/UClqF38koy3zeCTdFDkEIXbg",
      rss: "/rss.xml",
    },
  };
})();
