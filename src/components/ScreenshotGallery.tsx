import { useCallback, useEffect, useState } from "react";

interface ScreenshotGalleryProps {
  screenshots: { imageUrl: string }[];
}

/**
 * Galerie de captures d'écran — mosaïque à coins droits, ouverture en plein écran.
 * Utilisée sur l'accueil et dans les articles (MDX).
 */
export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected, close]);

  return (
    <div className="gallery-wrap">
      <div className="gallery">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.imageUrl}
            type="button"
            className="gallery__item"
            onClick={() => setSelected(index)}
            aria-label={`Agrandir la capture ${index + 1}`}
          >
            <img
              src={screenshot.imageUrl}
              alt={`Capture d'écran d'Inazuma Eleven GO Galaxy en français (${index + 1})`}
              loading="lazy"
              decoding="async"
            />
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Capture d'écran agrandie"
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Fermer">
            ×
          </button>
          <img
            src={screenshots[selected].imageUrl}
            alt={`Capture d'écran d'Inazuma Eleven GO Galaxy en français (${selected + 1})`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
