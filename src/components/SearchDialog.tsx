import { useEffect, useState, useCallback } from "react";
import { BookOpen, Wrench, Newspaper, Gamepad2 } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  const goTo = useCallback(
    (url: string) => {
      setQuery("");
      onClose();
      // En l'absence de React Router, on utilise la navigation native du navigateur
      window.location.href = url;
    },
    [onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  return (
    <CommandDialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title="Rechercher"
      description="Rechercher dans le site"
    >
      <Command>
        <CommandInput
          placeholder="Pages wiki, outils, actualites..."
          value={query}
          onValueChange={setQuery}
          onKeyDown={handleKeyDown}
        />
        <CommandList>
          {query.length < 2 && (
            <CommandGroup heading="Navigation rapide">
              <CommandItem value="nav-home" onSelect={() => goTo("/")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">Accueil</span>
              </CommandItem>
              <CommandItem value="nav-download" onSelect={() => goTo("/telechargement")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">Téléchargement & Patchs</span>
              </CommandItem>
              <CommandItem value="nav-wiki" onSelect={() => goTo("/wiki")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">Wiki & Outils</span>
              </CommandItem>
              <CommandItem value="nav-tutorial" onSelect={() => goTo("/tutoriel")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">Guides & Tutoriels</span>
              </CommandItem>
              <CommandItem value="nav-faq" onSelect={() => goTo("/faq")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">FAQ & Aide</span>
              </CommandItem>
              <CommandItem value="nav-about" onSelect={() => goTo("/apropos")}>
                <BookOpen size={15} className="text-primary shrink-0 mr-2" />
                <span className="font-bold">À propos & Équipe</span>
              </CommandItem>
            </CommandGroup>
          )}

          {query.length >= 2 && (
             <CommandEmpty>Recherche globale en construction...</CommandEmpty>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}