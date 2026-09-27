import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface ImageModalProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export function ImageModal({ src, alt = "Apercu agrandi", onClose }: ImageModalProps) {
  return (
    <Dialog open={!!src} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton
        className="max-w-[95vw] sm:max-w-3xl border-none bg-transparent shadow-none p-0 gap-0"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        {src && (
          <img
            src={src}
            alt={alt}
            className="max-h-[85vh] max-w-[95vw] object-contain rounded-2xl border border-border shadow-2xl select-none"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
