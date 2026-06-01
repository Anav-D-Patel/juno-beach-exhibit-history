import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ImageGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: Array<{
    src: string;
    caption: string;
    citation: string;
  }>;
  initialIndex?: number;
}

export function ImageGalleryModal({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
}: ImageGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  const currentImage = images[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setZoom(1);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setZoom(1);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 1));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Primary Source Image Gallery</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col h-full">
          {/* Image viewer */}
          <div className="relative flex-1 bg-black/5 flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={currentImage.src}
                alt={currentImage.caption}
                className="max-w-full max-h-full object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              />
            </div>

            {/* Zoom controls */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                className="bg-white/90"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <div className="bg-white/90 px-3 py-2 rounded text-sm font-mono">
                {Math.round(zoom * 100)}%
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleZoomIn}
                disabled={zoom >= 3}
                className="bg-white/90"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>

            {/* Navigation */}
            {images.length > 1 && (
              <>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </>
            )}

            {/* Close button */}
            <Button
              size="icon"
              variant="outline"
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Caption and metadata */}
          <div className="bg-card border-t border-border p-6">
            <p className="text-sm italic text-foreground mb-3">
              {currentImage.caption}
            </p>
            <p className="archive-label">
              <span className="font-semibold">SOURCE:</span> {currentImage.citation}
            </p>
            {images.length > 1 && (
              <p className="archive-label mt-2">
                Image {currentIndex + 1} of {images.length}
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
