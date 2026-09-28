import { Download as DownloadIcon, HardDrive, Gamepad2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const trackDownload = (file: string) => {
  if (typeof window !== "undefined") {
    if ((window as any).umami) {
      (window as any).umami.track("download", { file });
    } 
    else if ((window as any).plausible) {
      (window as any).plausible("Download", { props: { file } });
    }
  }
};

interface GameCardProps {
  title: string;
  logo: string;
  color: "supernova" | "bigbang" | "primary" | "accent";
  patchLink?: string;
  patchSize: string;
  romLink?: string;
  romSize?: string;
  patcherWindowsLink?: string;
  patcher3DSLink?: string;
  showPatch?: boolean;
  showRom?: boolean;
}

export function GameCard({
  title,
  logo,
  color,
  patchLink,
  patchSize,
  // romLink,
  romSize,
  patcherWindowsLink,
  patcher3DSLink,
  showPatch = true,
  showRom = false,
}: GameCardProps) {
  const isSupernova = color === "supernova" || color === "accent";

  const mainColorClass = isSupernova ? "text-supernova" : "text-bigbang";
  const btnColorClass = isSupernova
    ? "bg-supernova text-supernova-foreground hover:bg-supernova/90"
    : "bg-primary text-primary-foreground hover:bg-primary/90";
  const borderColorClass = isSupernova
    ? "hover:border-supernova/50"
    : "hover:border-primary/50";
  const iconColorClass = isSupernova ? "text-supernova" : "text-primary";
  //const btnOutlineClass = isSupernova
  //   ? "border-supernova/30 hover:bg-supernova/10 text-foreground"
  //   : "border-primary/30 hover:bg-primary/10 text-foreground";

  const isExternalPatch = patchLink ? patchLink.startsWith("http") : false;
  // const isExternalRom = romLink ? romLink.startsWith("http") : false;

  return (
    <Card
      className={`h-full bg-card border-border ${borderColorClass} transition-colors duration-300 flex flex-col`}
    >
      <CardHeader className="text-center pb-2">
        <CardTitle
          className={`text-2xl font-black tracking-tight ${mainColorClass} transition-colors`}
        >
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-between space-y-6 p-6 pt-2 flex-1">
        <div className="relative w-full flex justify-center py-4 my-auto">
          <img
            src={logo}
            alt={`${title} Logo`}
            loading="lazy"
            decoding="async"
            className="h-44 sm:h-52 object-contain drop-shadow-md"
          />
        </div>

        <div className="w-full space-y-3 pt-2">
          {showPatch && patchLink && (
            <Button
              asChild
              className={`w-full ${btnColorClass} font-black h-11 text-base cursor-pointer`}
            >
              <a
                href={patchLink}
                target={isExternalPatch ? "_blank" : undefined}
                rel={isExternalPatch ? "noopener noreferrer" : undefined}
                download={!isExternalPatch}
                onClick={() => trackDownload(patchLink)}
                className="inline-flex items-center justify-center gap-2"
              >
                <DownloadIcon className="h-4 w-4" />
                Télécharger le Patch (.zip)
              </a>
            </Button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {patcherWindowsLink ? (
              /* À décommenter plus tard :
              <Button asChild variant="outline" className={`w-full ${btnOutlineClass} font-black h-9 text-xs border-border cursor-pointer`}>
                <a href={patcherWindowsLink} target="_blank" rel="noopener noreferrer" onClick={() => trackDownload(patcherWindowsLink)} className="flex items-center justify-center gap-1.5">
                  <svg className="h-3.5 w-3.5 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.625L24 0v11.4h-13.051M0 12.75h9.75v9.451L0 20.85M10.949 12.75H24V24l-13.051-1.8z"/>
                  </svg>
                  <span>Windows</span>
                </a>
              </Button>
              */
              <Button
                variant="outline"
                disabled
                className="w-full font-black h-9 text-xs border-border/50 bg-secondary/20 text-muted-foreground/75 cursor-not-allowed opacity-90"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <svg
                    className="h-3.5 w-3.5 text-blue-500/70 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.625L24 0v11.4h-13.051M0 12.75h9.75v9.451L0 20.85M10.949 12.75H24V24l-13.051-1.8z" />
                  </svg>
                  <span>Windows</span>
                </div>
              </Button>
            ) : (
              <div />
            )}

            {patcher3DSLink ? (
              /* À décommenter plus tard :
              <Button asChild variant="outline" className={`w-full ${btnOutlineClass} font-black h-9 text-xs border-border cursor-pointer`}>
                <a href={patcher3DSLink} target="_blank" rel="noopener noreferrer" onClick={() => trackDownload(patcher3DSLink)} className="flex items-center justify-center gap-1.5">
                  <img src="/assets/icons/3ds-logo.webp" alt="3DS Logo" className="h-5 w-5 object-contain shrink-0" />
                  <span>3DS</span>
                </a>
              </Button>
              */
              <Button
                variant="outline"
                disabled
                className="w-full font-black h-9 text-xs border-border/50 bg-secondary/20 text-muted-foreground/75 cursor-not-allowed opacity-90"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <img
                    src="/assets/icons/3ds-logo.webp"
                    alt="3DS Logo"
                    className="h-5 w-5 object-contain shrink-0 opacity-50 grayscale"
                  />
                  <span>3DS</span>
                </div>
              </Button>
            ) : (
              <div />
            )}

            <Button
              variant="outline"
              disabled
              className="w-full font-black h-9 text-xs border-border/50 bg-secondary/20 text-muted-foreground/75 cursor-not-allowed opacity-90"
            >
              <div className="flex items-center justify-center gap-1.5">
                <img
                  src="/assets/icons/linux-logo.webp"
                  alt="Linux Logo"
                  className="h-4 w-4 object-contain shrink-0 opacity-50 grayscale"
                />
                <span>Linux</span>
              </div>
            </Button>
          </div>

          {/* À décommenter plus tard
          {showRom && romLink && (
            <Button asChild variant="outline" className={`w-full ${btnOutlineClass} font-black h-10 border-border cursor-pointer`}>
              <a href={romLink} target={isExternalRom ? "_blank" : undefined} rel={isExternalRom ? "noopener noreferrer" : undefined} download={!isExternalRom} onClick={() => trackDownload(romLink)} className="flex items-center justify-center gap-2">
                <Gamepad2 className="h-4 w-4 text-muted-foreground" />
                <span>Télécharger la ROM</span>
              </a>
            </Button>
          )}
          */}
          {showRom && (
            <Button
              variant="outline"
              disabled
              className="w-full font-black h-10 border-border/50 bg-secondary/20 text-muted-foreground/75 cursor-not-allowed opacity-90"
            >
              <div className="flex items-center justify-center gap-2">
                <Gamepad2 className="h-4 w-4 text-muted-foreground/70" />
                <span>Télécharger la ROM (Soon)</span>
              </div>
            </Button>
          )}

          {showPatch && showRom && <Separator className="bg-border my-2" />}

          <div className="flex items-center justify-center gap-3 text-[11px] text-muted-foreground uppercase tracking-wider font-mono font-black">
            {showPatch && patchSize && (
              <div className="flex items-center gap-1.5">
                <HardDrive size={13} className={iconColorClass} />
                <span>Patch : {patchSize}</span>
              </div>
            )}
            {showPatch && showRom && patchSize && romSize && (
              <div className="w-px bg-border h-3" />
            )}
            {showRom && romSize && (
              <div className="flex items-center gap-1.5">
                <HardDrive size={13} className="text-muted-foreground" />
                <span>ROM : {romSize}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}