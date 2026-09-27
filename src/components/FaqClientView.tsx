import { useState, useMemo } from "react";
import { ChevronRight, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import CategoryFilter from "@/components/CategoryFilter";

export interface FaqItemView {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
}

interface FaqClientViewProps {
  items: FaqItemView[];
}

export function FaqClientView({ items = [] }: FaqClientViewProps) {
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const categories = useMemo(() => {
    const list = items.map((i) => i.category).filter(Boolean) as string[];
    return Array.from(new Set(list)).sort();
  }, [items]);

  const filtered = useMemo(() => {
    if (!activeCat) return items;
    return items.filter((i) => i.category === activeCat);
  }, [items, activeCat]);

  return (
    <div className="relative min-h-screen text-foreground bg-background px-4 py-16 sm:py-24">
      <div className="relative z-10 max-w-3xl mx-auto space-y-8 sm:space-y-10">
        <div className="space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4">
            <a
              href="/"
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Accueil
            </a>
            <ChevronRight size={14} />
            <span className="text-primary font-black">FAQ</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight text-center">
            Foire Aux <span className="text-accent">Questions</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto text-center leading-relaxed">
            Trouvez rapidement des réponses aux interrogations les plus
            fréquentes concernant l'installation, les compatibilités et
            l'avancement du patch.
          </p>
        </div>

        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            active={activeCat}
            onChange={setActiveCat}
          />
        )}

        <div className="flex flex-col gap-3">
          <Accordion className="w-full space-y-3">
            {" "}
            {filtered.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border border-border bg-card rounded-xl px-4"
              >
                <AccordionTrigger className="text-sm sm:text-base font-black text-foreground hover:text-primary gap-3.5 cursor-pointer py-4">
                  <HelpCircle size={18} className="text-accent shrink-0" />
                  <span className="flex-1 text-left">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1 pl-8">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {filtered.length === 0 && (
            <div className="text-center text-muted-foreground py-12 flex flex-col items-center gap-2">
              <HelpCircle size={40} className="opacity-30 mb-2" />
              <p className="text-sm">
                Aucune question dans cette catégorie pour le moment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
