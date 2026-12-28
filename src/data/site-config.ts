/**
 * Réglages généraux du site.
 *
 * Ne contient que ce qui est réellement lu ailleurs dans le code :
 * identité, référencement, partage et liens sociaux. Les versions de patch
 * vivent dans `src/data/patches.ts`.
 */
export interface SiteConfig {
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

export const siteConfig: SiteConfig = {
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
