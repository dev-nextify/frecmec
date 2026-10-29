"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ZoomIn, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

// Proporciones conocidas para evitar Cumulative Layout Shift (CLS) en la carga inicial
const KNOWN_ASPECT_RATIOS: Record<string, number> = {
  "/services/1/image1.jpeg": 698 / 1600,
  "/services/1/image2.jpeg": 649 / 384,
  "/services/2/image3.jpeg": 698 / 1600,
  "/services/2/image4.jpeg": 368 / 490,
  "/services/2/image5.jpeg": 421 / 749,
  "/services/3/image6.jpeg": 698 / 1600,
  "/services/4/image11.jpeg": 1280 / 720,
  "/services/4/image12.jpeg": 720 / 1280,
  "/services/5/image10.jpeg": 1600 / 900,
  "/services/5/image8.jpeg": 248 / 392,
  "/services/5/image9.jpeg": 326 / 581,
  "/services/6/image13.jpeg": 599 / 450,
  "/services/6/image14.png": 800 / 800,
  "/services/7/image15.jpeg": 1599 / 899,
  "/services/7/image18.jpeg": 263 / 468,
  "/services/8/image19.jpeg": 297 / 527,
  "/services/8/image20.jpeg": 899 / 1599,
  "/services/8/image21.jpeg": 403 / 716,
  "/services/9/image22.png": 1047 / 571,
};

interface ServiceGalleryProps {
  images: string[];
  title: string;
}

export function ServiceGallery({ images, title }: ServiceGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [aspectRatios, setAspectRatios] = useState<Record<number, number>>({});

  const currentImage = images[selectedIndex] || images[0];

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) {
      setAspectRatios((prev) => ({
        ...prev,
        [selectedIndex]: naturalWidth / naturalHeight,
      }));
    }
  };

  const ratio =
    aspectRatios[selectedIndex] || KNOWN_ASPECT_RATIOS[currentImage] || 1;

  // Clasificación dinámica según proporción
  const isPortrait = ratio < 0.85;
  const isLandscape = ratio > 1.25;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Contenedor principal adaptable */}
      <div
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl border bg-muted/20 shadow-lg transition-all duration-300 flex items-center justify-center cursor-zoom-in",
          isPortrait &&
            "max-w-md mx-auto aspect-[4/5] sm:aspect-[3/4] max-h-[520px]",
          isLandscape &&
            "w-full aspect-[16/10] sm:aspect-video max-h-[480px]",
          !isPortrait &&
            !isLandscape &&
            "max-w-lg mx-auto aspect-square max-h-[480px]"
        )}
        onClick={() => setIsDialogOpen(true)}
      >
        {/* Fondo ambiental difuminado para armonizar bordes sin cortar la imagen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center filter blur-2xl scale-110 opacity-30 dark:opacity-20 pointer-events-none transition-all duration-500"
          style={{ backgroundImage: `url(${currentImage})` }}
        />
        <div className="absolute inset-0 bg-background/25 backdrop-blur-[2px] pointer-events-none" />

        {/* Imagen principal completa (object-contain evita cualquier corte o deformación) */}
        <div className="relative z-10 w-full h-full p-3 sm:p-5 flex items-center justify-center">
          <img
            key={currentImage}
            src={currentImage}
            alt={`${title} - Foto ${selectedIndex + 1}`}
            onLoad={handleImageLoad}
            className="max-h-full max-w-full object-contain rounded-lg drop-shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        {/* Badge indicador de número de imágenes */}
        {images.length > 1 && (
          <div className="absolute top-3 left-3 z-20 px-2.5 py-1 text-xs font-semibold rounded-full bg-background/80 text-foreground/80 backdrop-blur-md border shadow-xs pointer-events-none">
            {selectedIndex + 1} / {images.length}
          </div>
        )}

        {/* Botón de ampliar */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsDialogOpen(true);
          }}
          className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-background/85 hover:bg-background text-foreground backdrop-blur-md border shadow-sm transition-all hover:scale-105 cursor-pointer"
          aria-label="Ampliar imagen"
        >
          <ZoomIn className="w-3.5 h-3.5 text-primary" />
          <span>Ampliar</span>
        </button>

        {/* Botones de navegación prev/next si hay más de 1 imagen */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-background/80 hover:bg-background text-foreground backdrop-blur-md border shadow-md transition-all hover:scale-110 opacity-80 sm:opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-background/80 hover:bg-background text-foreground backdrop-blur-md border shadow-md transition-all hover:scale-110 opacity-80 sm:opacity-0 group-hover:opacity-100 cursor-pointer"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Tira de miniaturas interactivas (cuando hay más de una foto) */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-3 mt-4 overflow-x-auto py-2 w-full max-w-full">
          {images.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer shrink-0 shadow-xs",
                  isSelected
                    ? "border-primary ring-2 ring-primary/30 scale-105 shadow-md"
                    : "border-border/60 opacity-70 hover:opacity-100 hover:scale-102"
                )}
                aria-label={`Ver foto ${idx + 1}`}
              >
                <img
                  src={img}
                  alt={`${title} miniatura ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox emergente para vista en detalle a pantalla completa */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="!max-w-none !w-fit !h-fit p-3 sm:p-5 !bg-background/95 backdrop-blur-md !border border-border/40 shadow-2xl rounded-2xl flex flex-col items-center justify-center">
          <DialogTitle className="sr-only">
            {title} - Foto {selectedIndex + 1}
          </DialogTitle>
          <div className="relative flex items-center justify-center max-w-[92vw] max-h-[82vh]">
            <img
              src={currentImage}
              alt={`${title} ampliada`}
              className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg drop-shadow-2xl"
            />
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-4 mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrev}
                className="gap-1 rounded-full cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </Button>
              <span className="text-xs font-medium text-muted-foreground">
                {selectedIndex + 1} de {images.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                className="gap-1 rounded-full cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

