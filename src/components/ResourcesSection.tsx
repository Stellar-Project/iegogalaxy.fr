import { BookOpen, HelpCircle, GraduationCap, ArrowRight } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface ResourcesSectionProps {
  faqData: FaqItem[];
}

export function ResourcesSection({ faqData = [] }: ResourcesSectionProps) {
  const faqItems = faqData.slice(0, 3);

  const links = [
    {
      icon: BookOpen,
      label: "Wiki complet",
      desc: "Joueurs, techniques, esprits guerriers et objets",
      href: "/wiki",
      color: "text-primary",
      bg: "bg-primary/10 border border-primary/20",
    },
    {
      icon: HelpCircle,
      label: "Centre d'Aide & FAQ",
      desc: "Réponses aux questions les plus courantes",
      href: "/faq",
      color: "text-accent",
      bg: "bg-accent/10 border border-accent/20",
    },
    {
      icon: GraduationCap,
      label: "Guides & Tutoriels",
      desc: "Installation pas-a-pas sur 3DS et emulateur",
      href: "/tutoriel",
      color: "text-supernova",
      bg: "bg-supernova/10 border border-supernova/20",
    },
  ];

  return (
    <section className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 border-border">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="border-l-4 border-accent pl-4 space-y-1">
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Ressources & Outils
          </h2>
          <p className="text-sm text-muted-foreground">
            Tout le nécessaire pour installer, configurer et maîtriser le jeu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-center gap-4 p-4 bg-card border border-border hover:border-primary/50 rounded-lg transition-colors duration-200 group"
              >
                <div
                  className={`size-11 rounded-lg ${link.bg} flex items-center justify-center shrink-0`}
                >
                  <link.icon size={22} className={link.color} />
                </div>
                <div className="min-w-0">
                  <div className="font-black text-sm text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {link.desc}
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="ml-auto shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                />
              </a>
            ))}
          </div>

          <div>
            {faqItems.length > 0 && (
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xs font-black text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle size={14} className="text-primary" /> Questions fréquentes
                  </h3>
                  <a
                    href="/faq"
                    className="text-xs font-black text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1"
                  >
                    Voir tout <ArrowRight size={12} />
                  </a>
                </div>
                <div className="space-y-2.5">
                  <Accordion type="single" collapsible className="space-y-2.5">
                    {faqItems.map((item) => (
                      <AccordionItem 
                        key={item.id} 
                        value={item.id}
                        className="bg-card border border-border rounded-xl px-4 py-1 data-[state=open]:border-primary/50 transition-colors shadow-xs"
                      >
                        <AccordionTrigger className="text-xs sm:text-sm font-black text-foreground hover:text-primary py-3">
                          <span className="flex items-center gap-2 text-left">
                            <span className="size-1.5 rounded-full bg-primary shrink-0" />
                            {item.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-xs text-muted-foreground leading-relaxed pt-1 pb-3 pl-3.5 border-t border-border/40 mt-1 text-left">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}