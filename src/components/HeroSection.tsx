import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Download, Info, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface HeroSectionProps {
  backgrounds?: { imageUrl: string }[]
  latestPatch?: { version: string } | null
}

export function HeroSection({ backgrounds = [], latestPatch = null }: HeroSectionProps) {
  const [currentBgIndex, setCurrentBgIndex] = useState(0)

  useEffect(() => {
    if (backgrounds.length <= 1) return
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % backgrounds.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [backgrounds.length])

  const currentBgUrl = backgrounds[currentBgIndex]?.imageUrl

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-100px)] flex-col items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <AnimatePresence mode="popLayout">
          {currentBgUrl ? (
            <motion.div
              key={currentBgIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, zIndex: -1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${currentBgUrl}")`,
              }}
            />
          ) : (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{
                backgroundImage: "url('/assets/global/bg/bg_repeat.webp')",
                backgroundRepeat: "repeat",
              }}
            />
          )}
        </AnimatePresence>

        <div className="absolute inset-0 z-10 bg-radial from-background/90 via-background/70 to-background/40" />
        <div className="absolute inset-0 z-10 bg-linear-to-b from-background/50 via-transparent to-background" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 max-w-4xl space-y-6 text-center"
      >
        {latestPatch && (
          <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent px-4 py-1.5 text-xs font-black tracking-wide text-accent-foreground sm:text-sm">
            <Sparkles size={14} />
            <span>Patch Version {latestPatch.version} Disponible</span>
          </div>
        )}

        <div className="space-y-2">
          <h1 className="text-4xl leading-none font-black tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl">
            <span className="block text-accent">INAZUMA ELEVEN</span>
            <span className="mt-1 block text-primary">GO GALAXY</span>
          </h1>

          <div className="pt-2 text-xl font-black tracking-tight sm:text-3xl md:text-4xl">
            <span className="text-bigbang">BIG BANG</span>
            <span className="mx-2.5 font-light text-muted-foreground">/</span>
            <span className="text-supernova">SUPERNOVA</span>
            <span className="mt-2 block text-base font-black tracking-wide text-foreground/90 uppercase sm:text-xl md:text-2xl">
              Patch Français Intégral
            </span>
          </div>
        </div>

        <p className="mx-auto max-w-xl text-sm leading-relaxed font-bold text-foreground/90 sm:text-base md:text-lg">
          L'aventure ultime traduite par la team{" "}
          <strong className="font-black text-primary">Stellar Project</strong>.
          <br className="hidden sm:inline" />
          <span className="font-medium text-muted-foreground">
            {" "}
            Une expérience complète créée par des fans, pour des fans.
          </span>
        </p>

        <div className="flex flex-col items-center justify-center gap-3.5 pt-4 sm:flex-row sm:gap-4 sm:pt-6">
          <Button
            asChild
            size="lg"
            className="h-12 w-full cursor-pointer rounded-xl bg-primary px-8 text-sm font-black text-primary-foreground transition-colors hover:bg-primary/90 sm:h-13 sm:w-auto sm:text-base"
          >
            <a
              href="/telechargement"
              className="inline-flex items-center justify-center"
            >
              <Download className="mr-2 h-5 w-5 shrink-0" />
              <span>Télécharger le Patch</span>
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full cursor-pointer rounded-xl border-border bg-card px-8 text-sm font-black text-foreground transition-colors hover:bg-secondary sm:h-13 sm:w-auto sm:text-base"
          >
            <a
              href="/tutoriel"
              className="inline-flex items-center justify-center"
            >
              <Info className="mr-2 h-5 w-5 shrink-0 text-accent" />
              <span>Guide d'installation</span>
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}