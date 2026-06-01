import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Users, Zap } from 'lucide-react';
import { slides } from '@/data/slides';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ArtifactCard } from '@/components/ArtifactCard';
import { ImageGalleryModal } from '@/components/ImageGalleryModal';
import { InteractiveTimeline } from '@/components/InteractiveTimeline';

export default function ExhibitEnhanced() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [, setLocation] = useLocation();
  const [showGallery, setShowGallery] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);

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

  // Timeline events for D-Day
  const timelineEvents = [
    { time: '0430', title: 'Assault Begins', description: 'First wave approaches the beach' },
    { time: '0749', title: 'RWR Lands', description: 'Royal Winnipeg Rifles touch down' },
    { time: '0830', title: 'Chaudière Lands', description: 'French-Canadian regiment arrives' },
    { time: '1000', title: 'Beachhead Secured', description: 'Initial objectives captured' },
    { time: '1400', title: 'Inland Advance', description: 'Forces push 5km inland' },
    { time: '1800', title: 'Day Ends', description: '381 Canadians killed, 1,074 wounded' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero banner */}
      <div className="relative h-96 overflow-hidden border-b border-border">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663718408144/TRK9ykYiyM8Co5zvAAeX48/juno-beach-hero-DsNxAChFmFWsMGLU6BNrKN.webp"
          alt="D-Day landing at Juno Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <h1 className="font-serif text-5xl font-semibold text-white mb-2">
            Juno Beach: Canada's D-Day
          </h1>
          <p className="text-white/90 text-lg">
            An Interactive Museum Exhibit of Primary Sources
          </p>
        </div>
      </div>

      {/* Header with progress */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="archive-label mb-2">SLIDE {currentSlide + 1} OF {slides.length}</div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={showTimeline ? 'default' : 'outline'}
                onClick={() => setShowTimeline(!showTimeline)}
                className="gap-2"
              >
                <Zap className="w-4 h-4" />
                Timeline
              </Button>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-border rounded-full h-1.5">
            <div
              className="bg-primary h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-12">
        <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Timeline */}
            {showTimeline && (
              <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="archive-card p-4 sticky top-24">
                  <h3 className="font-serif text-lg font-semibold text-primary mb-4">
                    D-Day Timeline
                  </h3>
                  <InteractiveTimeline
                    events={timelineEvents}
                    currentIndex={Math.min(currentSlide, 5)}
                  />
                </div>
              </div>
            )}

            {/* Main content */}
            <div className={`${showTimeline ? 'lg:col-span-3' : 'lg:col-span-4'} order-1 lg:order-2`}>
              {/* Slide title */}
              <div className="mb-8">
                <h2 className="font-serif text-4xl font-normal text-primary mb-4">
                  {slide.title}
                </h2>
              </div>

              {/* Primary source card */}
              <ArtifactCard
                title={slide.title}
                type={slide.primarySource.type}
                description={slide.primarySource.description}
                caption={slide.primarySource.caption}
                citation={slide.primarySource.citation}
                date={slide.primarySource.date}
                photographer={slide.primarySource.photographer}
                onViewImage={() => setShowGallery(true)}
                isExpanded={true}
              />

              {/* Analysis section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2">
                  <div className="archive-card p-8">
                    <h3 className="font-serif text-2xl font-normal text-primary mb-4">
                      Historical Analysis
                    </h3>
                    <p className="text-foreground leading-relaxed mb-4">
                      {slide.analysis}
                    </p>
                    <div className="border-t border-border pt-4 mt-4">
                      <h4 className="font-serif text-lg font-normal text-primary mb-3">
                        Historical Context
                      </h4>
                      <p className="text-foreground leading-relaxed">
                        {slide.context}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key facts sidebar */}
                <div className="archive-card p-6 h-fit">
                  <h4 className="archive-label mb-4 block font-semibold">KEY FACTS</h4>
                  <ul className="space-y-3">
                    {slide.historicalFacts.map((fact, idx) => (
                      <li key={idx} className="text-sm text-foreground flex gap-3">
                        <span className="text-primary font-bold flex-shrink-0">→</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Related slides navigation */}
              <div className="mt-12 p-6 bg-secondary/5 rounded-sm border border-border">
                <h4 className="font-serif text-lg font-semibold text-primary mb-4">
                  Explore Related Topics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    currentSlide > 0 ? currentSlide - 1 : null,
                    currentSlide < slides.length - 1 ? currentSlide + 1 : null,
                    currentSlide < slides.length - 2 ? currentSlide + 2 : null,
                  ]
                    .filter((idx) => idx !== null)
                    .map((idx) => (
                      <Button
                        key={idx}
                        onClick={() => {
                          setIsTransitioning(true);
                          setTimeout(() => {
                            setCurrentSlide(idx as number);
                            setIsTransitioning(false);
                          }, 150);
                        }}
                        variant="outline"
                        className="text-xs h-auto py-3 text-left"
                      >
                        <span className="line-clamp-2">
                          {slides[idx as number]?.title}
                        </span>
                      </Button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-16 pt-8 border-t border-border">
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

      {/* Image gallery modal */}
      <ImageGalleryModal
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
        images={[
          {
            src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663718408144/TRK9ykYiyM8Co5zvAAeX48/juno-beach-hero-DsNxAChFmFWsMGLU6BNrKN.webp',
            caption: slide.primarySource.caption,
            citation: slide.primarySource.citation,
          },
        ]}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-serif text-lg font-semibold mb-2">About This Exhibit</h4>
              <p className="text-sm text-muted-foreground">
                This interactive museum exhibit explores Canada's experience on D-Day through primary historical sources.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-2">Primary Sources</h4>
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
          <div className="border-t border-border pt-8 text-center">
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
