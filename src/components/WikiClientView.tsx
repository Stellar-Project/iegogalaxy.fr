import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import CategoryFilter from "@/components/CategoryFilter";
import { BookOpen, Search, Grid3X3, List, Tag, FileText } from "lucide-react";

export interface WikiToolItem {
  id: string;
  name: string;
  description?: string;
  imagePath?: string;
  tags?: string[];
  firstPageSlug?: string;
  pagesCount?: number;
}

interface WikiClientViewProps {
  tools: WikiToolItem[];
}

export function WikiClientView({ tools = [] }: WikiClientViewProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const allTags = useMemo(
    () => Array.from(new Set(tools.flatMap((t) => t.tags || []))).sort(),
    [tools],
  );

  const filtered = useMemo(() => {
    let result = tools;
    if (activeTag) {
      result = result.filter((t) => t.tags?.includes(activeTag));
    }
    const q = search.trim().toLowerCase();
    if (q.length >= 2) {
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [tools, activeTag, search]);

  const totalPages = useMemo(
    () => tools.reduce((sum, t) => sum + (t.pagesCount || 0), 0),
    [tools],
  );

  return (
    <div className="space-y-8">
      {/* Barre de recherche */}
      <div className="max-w-xl mx-auto">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            type="text"
            placeholder="Rechercher un outil, un guide, un tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-card border-border pl-11 pr-4 py-3 text-sm"
          />
        </div>
      </div>

      {/* Filtres de tags & Switch Grille/Liste */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <CategoryFilter
          categories={allTags}
          active={activeTag}
          onChange={setActiveTag}
          className="justify-start"
        />

        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs text-muted-foreground font-mono">
            {filtered.length} {filtered.length > 1 ? "outils" : "outil"} ·{" "}
            {totalPages} pages
          </span>
          <ToggleGroup
            value={[view]}
            onValueChange={(val) =>
              val[0] && setView(val[0] as "grid" | "list")
            }
            className="bg-card rounded-xl border border-border p-0.5 shadow-xs gap-0"
          >
            <ToggleGroupItem
              value="grid"
              aria-label="Affichage en grille"
              className="p-1.5 rounded-lg data-[state=on]:bg-primary/15 data-[state=on]:text-primary cursor-pointer"
            >
              <Grid3X3 size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="list"
              aria-label="Affichage en liste"
              className="p-1.5 rounded-lg data-[state=on]:bg-primary/15 data-[state=on]:text-primary cursor-pointer"
            >
              <List size={16} />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {/* Affichage des résultats */}
      {filtered.length === 0 ? (
        <div className="text-center text-muted-foreground space-y-4 py-16">
          <BookOpen size={48} className="mx-auto opacity-30" />
          {search ? (
            <>
              <p className="text-sm">
                Aucun résultat ne correspond à «{" "}
                <span className="text-foreground font-medium">{search}</span> ».
              </p>
              <Button
                variant="link"
                size="sm"
                onClick={() => setSearch("")}
                className="text-xs text-primary font-black cursor-pointer"
              >
                Effacer la recherche
              </Button>
            </>
          ) : activeTag ? (
            <>
              <p className="text-sm">
                Aucun outil associé au tag «{" "}
                <span className="text-foreground font-medium">{activeTag}</span>{" "}
                ».
              </p>
              <Button
                variant="link"
                size="sm"
                onClick={() => setActiveTag(null)}
                className="text-xs text-primary font-black cursor-pointer"
              >
                Voir tous les outils
              </Button>
            </>
          ) : (
            <p className="text-sm">Aucun outil disponible pour le moment.</p>
          )}
        </div>
      ) : view === "grid" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tool) => {
            const href = tool.firstPageSlug
              ? tool.firstPageSlug.startsWith("/")
                ? tool.firstPageSlug
                : `/wiki${tool.firstPageSlug}`
              : null;
            const card = (
              <Card
                className={`bg-card border-border transition-colors duration-200 h-full group ${
                  href
                    ? "hover:border-primary/40 hover:bg-card/90"
                    : "opacity-90"
                }`}
              >
                <CardContent className="p-5 flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-3">
                    {tool.imagePath ? (
                      <img
                        src={tool.imagePath}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-10 object-contain rounded-lg shrink-0 bg-secondary/30 p-1 border border-border/40"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 border border-border/40">
                        <BookOpen size={18} className="text-muted-foreground" />
                      </div>
                    )}
                    <h3 className="text-base sm:text-lg font-black text-foreground group-hover:text-primary transition-colors truncate tracking-tight">
                      {tool.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1 mb-4 line-clamp-3">
                    {tool.description}
                  </p>

                  <div className="flex items-end justify-between mt-auto gap-2 pt-2 border-t border-border/40">
                    <div className="flex flex-wrap gap-1.5">
                      {tool.tags?.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[10px] bg-secondary/50 text-muted-foreground border-border px-2 py-0.5 gap-1 font-normal"
                        >
                          <Tag size={9} /> {tag}
                        </Badge>
                      ))}
                      {tool.tags && tool.tags.length > 3 && (
                        <span className="text-[10px] text-muted-foreground self-center">
                          +{tool.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {href ? (
                        <span className="inline-flex items-center gap-1 text-xs font-black text-primary group-hover:underline">
                          <FileText size={13} />
                          {(tool.pagesCount || 0) > 1
                            ? `${tool.pagesCount} pages`
                            : "Guide"}
                        </span>
                      ) : (
                        <span className="text-[11px] text-muted-foreground/60 font-medium">
                          En cours
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );

            return (
              <div key={tool.id}>
                {href ? (
                  <a href={href} className="block h-full">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((tool) => {
            const href = tool.firstPageSlug
              ? `/wiki/${tool.firstPageSlug}`
              : null;
            const card = (
              <Card
                className={`bg-card border-border transition-colors duration-200 ${
                  href
                    ? "hover:border-primary/40 hover:bg-card/90"
                    : "opacity-90"
                }`}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  {tool.imagePath ? (
                    <img
                      src={tool.imagePath}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 object-contain rounded-lg shrink-0 bg-secondary/30 p-1 border border-border/40"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 border border-border/40">
                      <BookOpen size={18} className="text-muted-foreground" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-foreground truncate text-sm sm:text-base">
                        {tool.name}
                      </h3>
                      <div className="hidden sm:flex gap-1">
                        {tool.tags?.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-[10px] bg-secondary/50 text-muted-foreground border-border px-1.5 py-0"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {tool.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {href ? (
                      <span className="inline-flex items-center gap-1 text-xs font-black text-primary">
                        <FileText size={13} />
                        {(tool.pagesCount || 0) > 1
                          ? `${tool.pagesCount} pages`
                          : "Lire"}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground/60 font-medium">
                        Aucune page
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            );

            return (
              <div key={tool.id}>
                {href ? (
                  <a href={href} className="block">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
