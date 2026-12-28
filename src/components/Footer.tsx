import { Heart, Code2, Rss } from "lucide-react";
import { RiTwitterXLine, RiGithubLine, RiYoutubeLine } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/data/site-config";
import { version as siteVersion } from "../../package.json";

interface FooterProps {
  patchVersion?: string;
}

export function Footer({ patchVersion = "?" }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const websiteVersion = `v${siteVersion}`; 

  const socialLinks = [
    {
      icon: RiTwitterXLine,
      href: siteConfig.social.twitter,
      colorClass: "hover:text-primary hover:bg-primary/10",
      label: "Twitter / X",
    },
    {
      icon: RiGithubLine,
      href: siteConfig.social.github,
      colorClass: "hover:text-foreground hover:bg-secondary",
      label: "GitHub",
    },
    {
      icon: RiYoutubeLine,
      href: siteConfig.social.youtube,
      colorClass: "hover:text-destructive hover:bg-destructive/10",
      label: "YouTube",
    },
    {
      icon: Rss,
      href: siteConfig.social.rss,
      colorClass: "hover:text-accent hover:bg-accent/10",
      label: "Flux RSS",
    },
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="relative bg-background text-muted-foreground text-sm overflow-hidden z-20 border-t border-border">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url('/assets/global/bg/bg_repeat.webp')",
            backgroundRepeat: "repeat",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/90 to-background/95" />
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            <div className="space-y-4">
              <a href="/" className="inline-block cursor-pointer">
                <img
                  src="/assets/pages/home/SN_BB_Logo_HD.webp"
                  alt="Inazuma Eleven GO Galaxy"
                  className="h-20 sm:h-24 w-auto object-contain transition-opacity hover:opacity-90"
                />
              </a>
              <p className="leading-relaxed text-muted-foreground text-xs sm:text-sm">
                Le patch de traduction française complet pour Inazuma Eleven GO Galaxy. Redécouvrez l'aventure spatiale sur Nintendo 3DS sans barrière de langue.
              </p>
              <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
                Inazuma Eleven est une marque déposée de <strong className="text-foreground/80 font-black">Level-5 Inc.</strong> Projet bénévole à but non lucratif réalisé par la communauté.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-foreground font-black tracking-tight">Stellar-Project</span>
              </div>
              <p className="text-left md:text-right text-muted-foreground text-xs">
                Suivez les actualités et les mises à jour du projet sur nos plateformes :
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className={`h-9 w-9 bg-card border-border text-foreground transition-colors duration-300 cursor-pointer ${social.colorClass}`}
                    asChild
                  >
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
              <p className="text-muted-foreground text-xs font-mono font-black">
                Site {websiteVersion} — Patch v{patchVersion}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p className="text-muted-foreground font-medium">
                © {currentYear} Stellar Project. Tous droits réservés.
              </p>
              <span className="hidden sm:inline text-border">•</span>
              <div className="flex items-center gap-3">
                <a
                  href="/mentions-legales"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium cursor-pointer"
                >
                  Mentions légales
                </a>
                <span className="text-border">•</span>
                <a
                  href="/plan-du-site"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium cursor-pointer"
                >
                  Plan du site
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
              <div className="flex items-center gap-1.5 text-muted-foreground font-medium">
                <span>Fait avec</span>
                <Heart size={13} className="text-destructive fill-destructive" />
                <span>par la communauté</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Code2 size={13} className="text-primary" />
                <div className="flex gap-1.5">
                  <Badge variant="outline" className="border-border text-muted-foreground bg-secondary/50 text-[10px] font-mono font-black px-2 py-0">
                    Astro
                  </Badge>
                  <Badge variant="outline" className="border-border text-muted-foreground bg-secondary/50 text-[10px] font-mono font-black px-2 py-0">
                    React
                  </Badge>
                  <Badge variant="outline" className="border-border text-muted-foreground bg-secondary/50 text-[10px] font-mono font-black px-2 py-0">
                    Tailwind
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}