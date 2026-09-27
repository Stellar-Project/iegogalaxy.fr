import { useState } from "react";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { ImageModal } from "./ImageModal";

interface ScreenshotGalleryProps {
  screenshots: { imageUrl: string }[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <ScreenshotCarousel screenshots={screenshots} onSelect={setSelectedImage} />
      <ImageModal src={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}