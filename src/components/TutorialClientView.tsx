import {
  Info,
  AlertTriangle,
  Gamepad2,
  HardDrive,
  FileArchive,
  ChevronRight,
  MonitorPlay,
  ExternalLink,
  Video,
  Trash2,
  CheckCircle2,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

interface StepProps {
  num: number
  color?: "accent" | "primary"
  children: React.ReactNode
}

function Step({ num, color = "accent", children }: StepProps) {
  const badgeClasses =
    color === "accent"
      ? "bg-accent/15 border-accent/40 text-accent"
      : "bg-primary/15 border-primary/40 text-primary"

  return (
    <div className="flex items-start gap-3">
      <div
        className={`h-6 w-6 rounded-full border ${badgeClasses} mt-0.5 flex shrink-0 items-center justify-center text-xs font-black shadow-xs`}
      >
        {num}
      </div>
      <div className="flex-1 pt-0.5 text-sm leading-relaxed font-medium text-muted-foreground">
        {children}
      </div>
    </div>
  )
}

export function TutorialClientView() {
  return (
    <div className="relative flex min-h-screen flex-col items-center bg-background px-4 py-16 text-foreground sm:py-24">
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-16">
        <div className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <a href="/" className="h-auto cursor-pointer p-0 text-xs text-muted-foreground hover:text-primary sm:text-sm">
              Accueil
            </a>
            <ChevronRight size={14} />
            <span className="font-black text-primary">Tutoriel</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Guide <span className="text-accent">d'Installation</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed font-medium text-muted-foreground sm:text-base">
            Suivez attentivement les étapes ci-dessous pour installer le patch
            français sur console Nintendo 3DS (Luma3DS) ou sur émulateurs
            (Citra, Azahar).
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 text-xs font-black sm:gap-8">
          {[
            {
              num: "1",
              label: "Prérequis",
              color: "text-accent border-accent/40 bg-accent/10",
            },
            {
              num: "2",
              label: "Nettoyage",
              color: "text-destructive border-destructive/40 bg-destructive/10",
            },
            {
              num: "3",
              label: "Installation",
              color: "text-primary border-primary/40 bg-primary/10",
            },
          ].map((step, i) => (
            <div key={step.num} className="flex items-center gap-2">
              <div
                className={`h-7 w-7 rounded-full border ${step.color} flex items-center justify-center text-xs font-black shadow-xs`}
              >
                {step.num}
              </div>
              <span className="hidden text-foreground sm:inline">
                {step.label}
              </span>
              {i < 2 && <div className="hidden h-px w-8 bg-border sm:block" />}
            </div>
          ))}
        </div>

        <Alert className="border-primary/30 bg-primary/10 text-foreground">
          <Info className="h-4 w-4 shrink-0 text-primary" />
          <AlertTitle className="mb-1 font-black text-primary">
            À propos du patch français
          </AlertTitle>
          <AlertDescription className="text-xs leading-relaxed font-medium text-muted-foreground sm:text-sm">
            <span>
              Ce patch traduit les dialogues, l'histoire principale, les noms de
              techniques, les talents et les interfaces pour vous offrir une
              immersion complète en français.
            </span>
          </AlertDescription>
        </Alert>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-black text-accent">
              1
            </div>
            <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Vérifier votre équipement
            </h2>
          </div>

          <Alert className="border-accent/30 bg-card/70 text-foreground shadow-xs">
            <AlertTriangle className="h-4 w-4 shrink-0 text-accent" />
            <AlertTitle className="mb-1 font-black text-accent">
              Pas encore équipé ?
            </AlertTitle>
            <AlertDescription className="text-xs leading-relaxed font-medium text-muted-foreground sm:text-sm">
              <span>
                Si votre 3DS n'est pas encore sous{" "}
                <strong className="font-black text-foreground">
                  Custom Firmware (CFW)
                </strong>{" "}
                ou si vous n'avez pas installé d'
                <strong className="font-black text-foreground">émulateur</strong>,
                consultez d'abord ces guides :
              </span>
            </AlertDescription>
          </Alert>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2.5 text-base font-black tracking-tight text-accent sm:text-lg">
                  <Gamepad2 className="h-5 w-5" />
                  Guide 3DS (CFW & Luma3DS)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="text-xs leading-relaxed font-medium text-muted-foreground sm:text-sm">
                  Indispensable sur 2DS / 3DS. Votre console doit être équipée
                  de Luma3DS pour activer le patch sans altérer vos cartouches
                  d'origine.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <a
                    href="https://3ds.hacks.guide/fr_FR/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 rounded-md border border-accent/30 bg-accent/10 py-2 text-xs font-black text-accent hover:bg-accent/20 transition-colors"
                  >
                    <ExternalLink size={14} /> Guide Hack 3DS
                  </a>
                  <a
                    href="https://www.youtube.com/watch?v=A9f1izV-QVk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 rounded-md border border-destructive/30 bg-destructive/10 py-2 text-xs font-black text-destructive hover:bg-destructive/20 transition-colors"
                  >
                    <Video size={14} /> Tuto Vidéo
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2.5 text-base font-black tracking-tight text-primary sm:text-lg">
                  <MonitorPlay className="h-5 w-5" />
                  Émulateurs PC / Android
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="text-xs leading-relaxed font-medium text-muted-foreground sm:text-sm">
                  Logiciels recommandés pour faire tourner le jeu sur votre
                  ordinateur ou smartphone avec de meilleurs graphismes.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <a
                    href="https://azahar-emu.org/pages/download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 rounded-md border border-border bg-secondary/60 py-2 text-xs font-black text-foreground hover:border-primary/40 hover:bg-secondary transition-colors"
                  >
                    <img
                      src="/assets/pages/tutorial/azahar-logo.svg"
                      alt="Azahar"
                      className="h-4 w-4 object-contain"
                    />
                    Azahar Emulator
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-destructive/20 bg-destructive/10 text-sm font-black text-destructive">
              2
            </div>
            <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Nettoyage des anciens fichiers
            </h2>
          </div>

          <Alert
            variant="destructive"
            className="border-destructive/30 bg-destructive/10 text-destructive shadow-xs"
          >
            <Trash2 className="h-4 w-4 shrink-0" />
            <AlertTitle className="mb-1 font-black">
              Étape Critique : Éviter les conflits de version
            </AlertTitle>
            <AlertDescription className="text-xs leading-relaxed font-medium text-muted-foreground sm:text-sm">
              <span>
                Si vous possédiez une version antérieure du patch ou une ROM
                modifiée,{" "}
                <strong className="font-black text-foreground">
                  supprimez les anciens dossiers
                </strong>{" "}
                avant d'installer la dernière mise à jour.
              </span>
            </AlertDescription>
          </Alert>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-black tracking-tight text-foreground sm:text-lg">
                  <HardDrive className="h-5 w-5 text-accent" />
                  Sur Nintendo 3DS
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3.5 text-xs text-muted-foreground sm:text-sm">
                <Step num={1} color="accent">
                  Insérez votre carte SD sur PC et ouvrez le répertoire{" "}
                  <strong className="font-mono font-black text-foreground">
                    luma/titles/
                  </strong>
                  .
                </Step>
                <Step num={2} color="accent">
                  Supprimez les dossiers correspondants s'ils existent :
                  <div className="mt-2 space-y-1.5 border-l-2 border-border pl-3">
                    <code className="block w-fit rounded border border-border bg-secondary px-2 py-0.5 font-mono text-xs font-black text-foreground">
                      000400000010BB00 (Supernova)
                    </code>
                    <code className="block w-fit rounded border border-border bg-secondary px-2 py-0.5 font-mono text-xs font-black text-foreground">
                      000400000010BA00 (Big Bang)
                    </code>
                  </div>
                </Step>
                <Step num={3} color="accent">
                  Si vous aviez un{" "}
                  <strong className="font-black text-foreground">.CIA</strong>{" "}
                  pré-patché installé, désinstallez-le proprement via{" "}
                  <strong className="font-black text-foreground">FBI</strong> (
                  <em>Titles &gt; Delete Title And Ticket</em>).
                </Step>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-black tracking-tight text-foreground sm:text-lg">
                  <MonitorPlay className="h-5 w-5 text-primary" />
                  Sur Émulateur (PC / Android)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3.5 text-xs text-muted-foreground sm:text-sm">
                <Step num={1} color="primary">
                  Dans la liste des jeux de l'émulateur, faites un{" "}
                  <strong className="font-black text-foreground">
                    Clic-droit
                  </strong>{" "}
                  sur le jeu.
                </Step>
                <Step num={2} color="primary">
                  Cliquez sur{" "}
                  <strong className="font-black text-foreground">
                    Ouvrir l'emplacement des mods
                  </strong>{" "}
                  (ou <em>Open Mod Location</em>).
                </Step>
                <Step num={3} color="primary">
                  Supprimez l'ancien dossier{" "}
                  <strong className="font-mono font-black text-foreground">
                    RomFS
                  </strong>{" "}
                  présent dans ce dossier.
                </Step>
                <Step num={4} color="primary">
                  Si vous utilisiez une ROM pré-patchée obsolète, supprimez
                  l'ancien fichier{" "}
                  <strong className="font-mono font-black text-foreground">
                    .3ds / .cia
                  </strong>
                  .
                </Step>
              </CardContent>
            </Card>
          </div>
        </div>

        <div id="instructions" className="space-y-6 pb-12">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-black text-primary">
              3
            </div>
            <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Installation du Patch
            </h2>
          </div>

          <Accordion
            defaultValue={["console-3ds"]}
            className="w-full space-y-4"
          >
            <AccordionItem
              value="console-3ds"
              className="overflow-hidden border border-border bg-card px-4 sm:px-6"
            >
              <AccordionTrigger className="cursor-pointer py-4 text-foreground hover:text-accent">
                <div className="flex items-center gap-3">
                  <HardDrive className="h-5 w-5 text-accent" />
                  <span className="text-base font-black tracking-tight sm:text-lg">
                    Méthode Console Nintendo 3DS
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="space-y-6 pt-2 pb-6 text-muted-foreground">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-accent/40 bg-accent/10 text-xs font-black text-accent"
                    >
                      LayeredFS (Méthode Recommandée)
                    </Badge>
                    <h4 className="flex items-center gap-1.5 text-sm font-black text-foreground">
                      <FileArchive size={15} /> Via l'archive Patch (.zip)
                    </h4>
                  </div>
                  <div className="space-y-3">
                    <Step num={1} color="accent">
                      Extrayez l'archive{" "}
                      <strong className="font-mono font-black text-foreground">
                        .zip
                      </strong>{" "}
                      téléchargée depuis la page Téléchargement.
                    </Step>
                    <Step num={2} color="accent">
                      Copiez le dossier{" "}
                      <strong className="font-mono font-black text-foreground">
                        luma
                      </strong>{" "}
                      directement à la{" "}
                      <strong className="font-black text-foreground">
                        racine
                      </strong>{" "}
                      de votre carte SD.
                    </Step>
                    <Step num={3} color="accent">
                      Réinsérez la carte SD dans votre 3DS et allumez la console
                      en maintenant le bouton{" "}
                      <strong className="font-black text-foreground">
                        SELECT
                      </strong>{" "}
                      enfoncé.
                    </Step>
                    <Step num={4} color="accent">
                      Dans le menu de configuration Luma3DS, cochez l'option{" "}
                      <strong className="font-black text-foreground">
                        (x) Enable game patching
                      </strong>{" "}
                      avec le bouton{" "}
                      <strong className="font-black text-foreground">A</strong>.
                    </Step>
                    <Step num={5} color="accent">
                      Appuyez sur{" "}
                      <strong className="font-black text-foreground">
                        START
                      </strong>{" "}
                      pour sauvegarder et redémarrer la console. Lancez votre
                      jeu original : il est désormais en français !
                    </Step>
                  </div>
                </div>

                <div className="h-px bg-border/60" />

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary/40 bg-primary/10 text-xs font-black text-primary"
                    >
                      Installation Directe
                    </Badge>
                    <h4 className="flex items-center gap-1.5 text-sm font-black text-foreground">
                      <HardDrive size={15} /> Via ROM pré-patchée (.cia)
                    </h4>
                  </div>
                  <div className="space-y-3">
                    <Step num={1} color="primary">
                      Copiez le fichier{" "}
                      <strong className="font-mono font-black text-foreground">
                        .cia
                      </strong>{" "}
                      dans le dossier{" "}
                      <strong className="font-mono font-black text-foreground">
                        cias/
                      </strong>{" "}
                      de votre carte SD.
                    </Step>
                    <Step num={2} color="primary">
                      Lancez l'application{" "}
                      <strong className="font-black text-foreground">
                        FBI
                      </strong>{" "}
                      sur votre 3DS.
                    </Step>
                    <Step num={3} color="primary">
                      Naviguez dans{" "}
                      <strong className="font-mono font-black text-foreground">
                        SD &gt; cias
                      </strong>
                      .
                    </Step>
                    <Step num={4} color="primary">
                      Sélectionnez le fichier du jeu et choisissez{" "}
                      <strong className="font-black text-foreground">
                        Install and delete CIA
                      </strong>{" "}
                      pour installer le jeu sur le menu HOME.
                    </Step>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="emulator"
              className="overflow-hidden border border-border bg-card px-4 sm:px-6"
            >
              <AccordionTrigger className="cursor-pointer py-4 text-foreground hover:text-primary">
                <div className="flex items-center gap-3">
                  <MonitorPlay className="h-5 w-5 text-primary" />
                  <span className="text-base font-black tracking-tight sm:text-lg">
                    Méthode Émulateur (Citra / Azahar)
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="space-y-6 pt-2 pb-6 text-muted-foreground">
                <Alert className="border-primary/30 bg-primary/10 text-foreground">
                  <Info className="h-4 w-4 shrink-0 text-primary" />
                  <AlertDescription className="text-xs font-medium sm:text-sm">
                    <span>
                      Compatible avec Citra Nightly/Canary et Azahar Emulator sur
                      Windows, macOS, Linux et Android.
                    </span>
                  </AlertDescription>
                </Alert>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-accent/40 bg-accent/10 text-xs font-black text-accent"
                    >
                      Dossier Mod (Recommandé)
                    </Badge>
                    <h4 className="flex items-center gap-1.5 text-sm font-black text-foreground">
                      <FileArchive size={15} /> Via Patch LayeredFS (.zip)
                    </h4>
                  </div>
                  <div className="space-y-3">
                    <Step num={1} color="accent">
                      Dans votre émulateur, faites un{" "}
                      <strong className="font-black text-foreground">
                        Clic-droit
                      </strong>{" "}
                      sur la jaquette du jeu japonais.
                    </Step>
                    <Step num={2} color="accent">
                      Sélectionnez{" "}
                      <strong className="font-black text-foreground">
                        Ouvrir l'emplacement des mods
                      </strong>{" "}
                      (ou <em>Open Mods Directory</em>).
                    </Step>
                    <Step num={3} color="accent">
                      Ouvrez le dossier{" "}
                      <strong className="font-mono font-black text-foreground">
                        luma/titles/&lt;TITLE_ID&gt;/
                      </strong>{" "}
                      situé à l'intérieur du zip téléchargé.
                    </Step>
                    <Step num={4} color="accent">
                      Glissez-déposez le sous-dossier{" "}
                      <strong className="font-mono font-black text-foreground">
                        RomFS
                      </strong>{" "}
                      directement dans le dossier des mods ouvert par
                      l'émulateur.
                    </Step>
                  </div>
                </div>

                <div className="h-px bg-border/60" />

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary/40 bg-primary/10 text-xs font-black text-primary"
                    >
                      Fichiers Prêts à l'emploi
                    </Badge>
                    <h4 className="flex items-center gap-1.5 text-sm font-black text-foreground">
                      <HardDrive size={15} /> Via ROM pré-patchée (.3ds / .cia)
                    </h4>
                  </div>
                  <div className="space-y-3 pl-1">
                    <div className="rounded-xl border border-border/80 bg-secondary/40 p-3">
                      <p className="mb-1 flex items-center gap-2 text-xs font-black text-foreground sm:text-sm">
                        <CheckCircle2 size={15} className="text-primary" />{" "}
                        Fichier .3DS :
                      </p>
                      <p className="pl-6 text-xs leading-relaxed font-medium text-muted-foreground">
                        Faites{" "}
                        <strong className="font-black text-foreground">
                          Fichier &gt; Charger un fichier
                        </strong>{" "}
                        et sélectionnez votre fichier{" "}
                        <code className="font-mono font-black text-foreground">
                          .3ds
                        </code>{" "}
                        pour démarrer directement.
                      </p>
                    </div>

                    <div className="rounded-xl border border-border/80 bg-secondary/40 p-3">
                      <p className="mb-1 flex items-center gap-2 text-xs font-black text-foreground sm:text-sm">
                        <CheckCircle2 size={15} className="text-primary" />{" "}
                        Fichier .CIA :
                      </p>
                      <p className="pl-6 text-xs leading-relaxed font-medium text-muted-foreground">
                        Faites{" "}
                        <strong className="font-black text-foreground">
                          Fichier &gt; Installer un CIA
                        </strong>
                        . Le jeu apparaîtra de manière permanente dans votre
                        grille de jeux.
                      </p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  )
}