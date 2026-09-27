import { useState, useMemo } from "react";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CategoryFilter from "@/components/CategoryFilter";

export interface Post {
  id: string;
  slug: string;
  title: string;
  category?: string;
  createdAt: string | Date;
  excerpt?: string;
}

interface NewsSectionProps {
  posts: Post[];
}

export function NewsSection({ posts = [] }: NewsSectionProps) {
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const cats = useMemo(() => {
    const list = posts.map((p) => p.category).filter(Boolean) as string[];
    return Array.from(new Set(list)).sort();
  }, [posts]);

  const filtered = activeCat
    ? posts.filter((p) => p.category === activeCat)
    : posts;
  const featured = filtered[0];
  const rest = filtered.slice(1, 3);

  return (
    <section className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 border-border">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="border-l-4 border-primary pl-4 space-y-1">
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Dernières Nouvelles
          </h2>
          <p className="text-sm text-muted-foreground">
            Suivez l'avancement des patchs, événements et sorties de la team Stellar Project.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border rounded-xl bg-card/50">
            <Newspaper size={32} className="mx-auto text-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground font-medium">Aucune actualité publiée pour le moment.</p>
          </div>
        ) : (
          <>
            <CategoryFilter
              categories={cats}
              active={activeCat}
              onChange={setActiveCat}
            />

            <div className="space-y-6">
            {featured && (
              <div>
                <a href={`/actualites/${featured.slug}`} className="block group">
                  <div className="bg-card border border-border hover:border-primary/50 rounded-lg p-6 sm:p-8 transition-colors duration-300">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground mb-3">
                      {featured.category && (
                        <Badge
                          variant="outline"
                          className="bg-primary/10 border-primary/20 text-primary text-[10px] font-black"
                        >
                          {featured.category}
                        </Badge>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} />
                        {new Date(featured.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-foreground group-hover:text-primary transition-colors mb-2 tracking-tight">
                      {featured.title}
                    </h3>
                    {featured.excerpt && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {featured.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-black text-primary group-hover:text-primary/80 transition-colors">
                      Lire l'article <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </a>
              </div>
            )}

            {rest.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {rest.map((post) => (
                  <a
                    key={post.id}
                    href={`/actualites/${post.slug}`}
                    className="block group h-full"
                  >
                    <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300 h-full">
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground mb-3">
                          {post.category && (
                            <Badge
                              variant="outline"
                              className="bg-primary/10 border-primary/20 text-primary text-[10px] font-black"
                            >
                              {post.category}
                            </Badge>
                          )}
                          <span className="flex items-center gap-1.5">
                            <Calendar size={13} />
                            {new Date(post.createdAt).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <h3 className="text-lg font-black text-foreground group-hover:text-primary transition-colors mb-2 tracking-tight">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-sm text-muted-foreground flex-1 leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        )}
                        <span className="mt-4 text-sm font-black text-primary group-hover:text-primary/80 flex items-center gap-1.5">
                          Lire la suite <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            )}
          </div>
          </>
        )}
      </div>
    </section>
  );
}