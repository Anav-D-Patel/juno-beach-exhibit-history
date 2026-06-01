import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from '@/data/slides';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function Exhibit() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [, setLocation] = useLocation();

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setIsTransitioning(false);
      }, 150);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setIsTransitioning(false);
      }, 150);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-serif text-4xl font-semibold text-primary mb-2">
                Juno Beach: Canada's D-Day
              </h1>
              <p className="text-muted-foreground">
                An Online Museum Exhibit of Primary Sources
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-border rounded-full h-1">
            <div
              className="bg-primary h-1 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-12">
        <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
          {/* Timeline spine indicator */}
          <div className="flex gap-12">
            {/* Left sidebar - Timeline */}
            <div className="hidden lg:flex flex-col items-center w-16 flex-shrink-0">
              <div className="w-1 bg-border flex-1 relative">
                <div
                  className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full transition-all duration-300"
                  style={{
                    top: `${(currentSlide / (slides.length - 1)) * 100}%`,
                    marginTop: '-8px'
                  }}
                />
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 max-w-4xl">
              {/* Slide number and title */}
              <div className="mb-8">
                <div className="archive-label mb-3">
                  SLIDE {currentSlide + 1} OF {slides.length}
                </div>
                <h2 className="font-serif text-3xl font-normal text-primary mb-4">
                  {slide.title}
                </h2>
              </div>

              {/* Primary source section */}
              <div className="archive-card p-8 mb-8">
                {/* Primary source image placeholder */}
                <div className="mb-6 bg-muted rounded-sm aspect-video flex items-center justify-center border border-border">
                  <div className="text-center">
                    <div className="text-muted-foreground text-sm mb-2">
                      {slide.primarySource.type.toUpperCase()} PRIMARY SOURCE
                    </div>
                    <p className="text-muted-foreground italic">
                      {slide.primarySource.description}
                    </p>
                  </div>
                </div>

                {/* Primary source caption and citation */}
                <div className="border-t border-border pt-4">
                  <p className="text-sm mb-3 italic text-foreground">
                    {slide.primarySource.caption}
                  </p>
                  <div className="archive-label space-y-1">
                    <div>
                      <span className="font-semibold">SOURCE:</span> {slide.primarySource.citation}
                    </div>
                    {slide.primarySource.photographer && (
                      <div>
                        <span className="font-semibold">PHOTOGRAPHER:</span> {slide.primarySource.photographer}
                      </div>
                    )}
                    <div>
                      <span className="font-semibold">DATE:</span> {slide.primarySource.date}
                    </div>
                  </div>
                </div>
              </div>

              {/* Analysis section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <h3 className="font-serif text-xl font-normal text-primary mb-4">
                    Historical Analysis
                  </h3>
                  <p className="text-foreground leading-relaxed mb-4">
                    {slide.analysis}
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {slide.context}
                  </p>
                </div>

                {/* Historical facts sidebar */}
                <div className="archive-card p-6">
                  <h4 className="archive-label mb-4 block">KEY FACTS</h4>
                  <ul className="space-y-3">
                    {slide.historicalFacts.map((fact, idx) => (
                      <li key={idx} className="text-sm text-foreground flex gap-3">
                        <span className="text-primary font-semibold flex-shrink-0">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
          <Button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </Button>

          <div className="text-center">
            <div className="archive-label mb-1">
              SLIDE {currentSlide + 1} / {slides.length}
            </div>
            {currentSlide === slides.length - 1 && (
              <p className="text-sm text-primary font-semibold">
                End of Exhibit
              </p>
            )}
          </div>

          <Button
            onClick={() => {
              if (currentSlide === slides.length - 1) {
                setLocation('/citations');
              } else {
                handleNext();
              }
            }}
            size="lg"
            className="gap-2"
          >
            {currentSlide === slides.length - 1 ? 'View Citations' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-serif text-lg font-semibold mb-2">About This Exhibit</h4>
              <p className="text-sm text-muted-foreground">
                This online museum exhibit explores Canada's experience on D-Day through primary historical sources.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-2">Sources</h4>
              <p className="text-sm text-muted-foreground">
                All materials are from the National Archives of Canada, Canadian War Museum, and Juno Beach Centre.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-2">Learn More</h4>
              <p className="text-sm text-muted-foreground">
                Visit the Juno Beach Centre in Normandy or explore the Canadian War Museum online.
              </p>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <Button
              onClick={() => setLocation('/citations')}
              variant="ghost"
              size="sm"
              className="mb-4"
            >
              View All Citations
            </Button>
            <p className="text-xs text-muted-foreground">© 2024 Juno Beach Museum Exhibit | Created for CHC 2D1 Canadian History</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
