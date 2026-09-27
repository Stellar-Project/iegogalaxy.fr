import {
  ChevronRight,
  Home,
  BookOpen,
  GraduationCap,
  Download,
  Gamepad2,
  Info,
  HelpCircle,
  Newspaper,
  Scale,
  Rss,
  Map,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SiteLink {
  label: string;
  href: string;
  description: string;
  icon: React.ElementType;
  external?: boolean;
}

interface SiteSection {
  title: string;
  links: SiteLink[];
}

const sections: SiteSection[] = [
  {
    title: "Le site",
    links: [
      {
        label: "Accueil",
        href: "/",
        description: "Présentation du projet, dernières actualités et accès rapide au patch.",
        icon: Home,
      },
      {
        label: "À propos",
        href: "/apropos",
        description: "L'histoire du projet, l'équipe et les remerciements.",
        icon: Info,
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Réponses aux questions les plus fréquentes sur le patch et son installation.",
        icon: HelpCircle,
      },
    ],
  },
  {
    title: "Traduction & Téléchargement",
    links: [
      {
        label: "Téléchargement",
        href: "/telechargement",
        description: "Récupérer la dernière version du patch de traduction française.",
        icon: Download,
      },
      {
        label: "Tutoriel d'installation",
        href: "/tutoriel",
        description: "Guide pas à pas pour installer le patch sur Citra, Azahar ou une 3DS.",
        icon: GraduationCap,
      },
      {
        label: "Jeux & Mods",
        href: "/jeux",
        description: "Découvrir les autres projets et modifications disponibles.",
        icon: Gamepad2,
      },
    ],
  },
  {
    title: "Ressources & Communauté",
    links: [
      {
        label: "Wiki & Outils",
        href: "/wiki",
        description: "Documentation technique et outils utilisés pour la traduction du jeu.",
        icon: BookOpen,
      },
      {
        label: "Flux RSS",
        href: "/rss.xml",
        description: "Suivre les actualités du projet directement depuis votre lecteur de flux.",
        icon: Rss,
      },
    ],
  },
  {
    title: "Informations légales",
    links: [
      {
        label: "Mentions légales",
        href: "/mentions-legales",
        description: "Droits d'auteur, propriété intellectuelle, hébergement et confidentialité.",
        icon: Scale,
      },
    ],
  },
];

export function SiteNavigationClientView() {
  return (
    <div className="relative min-h-screen bg-background text-foreground py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-4 mb-10">
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs sm:text-sm">
            <Button
              variant="link"
              asChild
              className="text-muted-foreground hover:text-primary p-0 h-auto text-xs sm:text-sm cursor-pointer"
            >
              <a href="/">Accueil</a>
            </Button>
            <ChevronRight size={14} />
            <span className="text-primary font-black">Plan du site</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <Map size={22} />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
              Plan du <span className="text-accent">Site</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Toutes les pages du site Stellar Project, regroupées par catégorie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <Card key={section.title} className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-black text-foreground tracking-tight flex items-center gap-2">
                  <Newspaper size={16} className="text-primary" />
                  {section.title}
                </h2>
                <ul className="space-y-3">
                  {section.links.map((link) => {
                    const Icon = link.icon;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="group flex items-start gap-3 rounded-lg p-2 -mx-2 hover:bg-secondary/50 transition-colors cursor-pointer"
                        >
                          <div className="mt-0.5 p-1.5 rounded-lg bg-secondary/60 text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors shrink-0">
                            <Icon size={15} />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                              {link.label}
                            </span>
                            <span className="block text-xs text-muted-foreground leading-relaxed mt-0.5">
                              {link.description}
                            </span>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}