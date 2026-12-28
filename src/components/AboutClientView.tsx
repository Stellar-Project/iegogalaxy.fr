import { useMemo } from "react"
import {
  ChevronRight,
  Users,
  Clock,
  Heart,
  Rocket,
  Palette,
  Star,
  Wrench,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  DiscordMemberCard,
  type TeamMember as CardTeamMember,
} from "@/components/DiscordMemberCard"
import type { Credit } from "@/data/credits"

const iconMap: Record<string, React.ElementType> = {
  "Graphismes & Visuels": Palette,
  "Anciens Traducteurs": Wrench,
  "Remerciements Spéciaux": Heart,
}

const colorMap: Record<string, string> = {
  "Graphismes & Visuels": "text-supernova",
  "Anciens Traducteurs": "text-primary",
  "Remerciements Spéciaux": "text-destructive",
}

interface AboutClientViewProps {
  members: any[];
  timelineEvents: any[];
  credits: Credit[];
}

export function AboutClientView({ members = [], timelineEvents = [], credits = [] }: AboutClientViewProps) {
  const creditsByCategory = useMemo(() => {
    return credits.reduce<Record<string, Credit[]>>((acc, item) => {
      const category = item.category || "Remerciements"
      if (!acc[category]) acc[category] = []
      acc[category].push(item)
      return acc
    }, {})
  }, [credits])

  return (
    <div className="relative flex min-h-screen flex-col items-center bg-background px-4 py-16 text-foreground sm:py-24">
      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-16 sm:space-y-20">
        <div className="space-y-4 text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <a
              href="/"
              className="h-auto cursor-pointer p-0 text-xs text-muted-foreground hover:text-primary sm:text-sm underline-offset-4 hover:underline"
            >
              Accueil
            </a>  
            <ChevronRight size={14} />
            <span className="font-black text-primary">À Propos</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-6xl">
            Stellar <span className="text-accent">Project</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed font-medium text-muted-foreground sm:text-lg">
            Une équipe de passionnés réunis autour d'un but commun : rendre
            l'expérience Inazuma Eleven GO Galaxy accessible à l'ensemble de la
            communauté francophone.
          </p>
        </div>

        <Card className="border-border bg-card">
          <CardContent className="p-6 md:p-10">
            <div className="grid gap-8 text-center md:grid-cols-3">
              <div className="space-y-2">
                <h3 className="text-4xl font-black text-foreground">2+</h3>
                <p className="text-xs font-black tracking-wider text-muted-foreground uppercase">
                  Années de travail
                </p>
              </div>
              <div className="space-y-2 border-y border-border/80 py-6 md:border-x md:border-y-0 md:py-0">
                <h3 className="text-4xl font-black text-accent">100%</h3>
                <p className="text-xs font-black tracking-wider text-muted-foreground uppercase">
                  Bénévole & Fan-made
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-black text-primary">15k+</h3>
                <p className="text-xs font-black tracking-wider text-muted-foreground uppercase">
                  Lignes de texte traduites
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {timelineEvents.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Clock className="h-6 w-6 text-accent" />
              <h2 className="text-2xl font-black tracking-tight text-foreground">
                Notre Histoire
              </h2>
            </div>
            <Separator className="bg-border/60" />

            <div className="relative ml-3 space-y-12 border-l border-border/80 py-4 md:ml-6">
              {timelineEvents.map((event, index) => (
                <div key={event.id || index} className="relative pl-8 md:pl-12">
                  <div className="absolute top-2 -left-1.25 h-2.5 w-2.5 rounded-full bg-accent" />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-mono text-2xl font-black text-accent">
                      {event.date}
                    </span>
                    <h3 className="text-xl font-black text-foreground">
                      {event.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed font-medium text-muted-foreground sm:text-base">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {members.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-black tracking-tight text-foreground">
                L'Équipe Active
              </h2>
            </div>
            <Separator className="bg-border/60" />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <DiscordMemberCard
                  key={member.id || member.name}
                  member={member as unknown as CardTeamMember}
                />
              ))}
            </div>
          </div>
        )}

        {Object.keys(creditsByCategory).length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Star className="h-6 w-6 text-accent" />
              <h2 className="text-2xl font-black tracking-tight text-foreground">
                Crédits & Remerciements
              </h2>
            </div>
            <Separator className="bg-border/60" />

            <div className="grid gap-6 md:grid-cols-3">
              {Object.entries(creditsByCategory).map(([category, items]) => {
                const Icon = iconMap[category] || Star
                const color = colorMap[category] || "text-accent"
                return (
                  <Card
                    key={category}
                    className="h-full border-border bg-card transition-colors hover:border-primary/50"
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-base font-black tracking-tight text-foreground sm:text-lg">
                        <Icon className={`h-5 w-5 ${color}`} />
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {items.map((item) => (
                          <li
                            key={item.id || item.personName}
                            className="flex items-center justify-between gap-2 rounded-lg p-2 transition-colors hover:bg-secondary/40"
                          >
                            <div className="text-sm">
                              <div className="font-black text-foreground">
                                {item.personName}
                              </div>
                              {item.task && (
                                <div className="text-xs font-medium text-muted-foreground">
                                  {item.task}
                                </div>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        <div className="space-y-6 pt-8 pb-8 text-center">
          <div className="mb-2 inline-flex items-center justify-center rounded-full border border-primary/20 bg-primary/10 p-3.5">
            <Rocket className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-foreground">
            Rejoignez l'aventure
          </h2>
          <p className="mx-auto max-w-lg text-sm leading-relaxed font-medium text-muted-foreground sm:text-base">
            Le projet reste ouvert aux passionnés. Si vous êtes traducteur,
            graphiste, relecteur ou développeur, venez nous faire un coucou sur
            Discord !
          </p>
          <Button
            size="lg"
            className="h-12 cursor-pointer rounded-full bg-[#5865F2] px-8 text-base font-black text-white transition-colors hover:bg-[#4752C4]"
            asChild
          >
            <a
              href="https://discord.gg/mtJ2EzxMkt"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rejoindre le Discord
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}