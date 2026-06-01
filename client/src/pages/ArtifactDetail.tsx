import { useState } from 'react';
import { useRoute, useLocation } from 'wouter';
import { getArtifactById } from '@/data/artifacts';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Upload, X } from 'lucide-react';

export default function ArtifactDetail() {
  const [match, params] = useRoute('/artifact/:id');
  const [, setLocation] = useLocation();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  if (!match) {
    return null;
  }

  const artifact = getArtifactById(params.id);

  if (!artifact) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-semibold text-primary mb-4">
            Artifact Not Found
          </h1>
          <Button onClick={() => setLocation('/museum')}>
            Return to Museum
          </Button>
        </div>
      </div>
    );
  }

  const typeColors: Record<string, string> = {
    photo: 'bg-blue-50 text-blue-900 border-blue-200',
    letter: 'bg-amber-50 text-amber-900 border-amber-200',
    document: 'bg-slate-50 text-slate-900 border-slate-200',
    poster: 'bg-red-50 text-red-900 border-red-200',
    map: 'bg-green-50 text-green-900 border-green-200',
    artifact: 'bg-purple-50 text-purple-900 border-purple-200',
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImagePreview(result);
        setUploadedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const displayImage = uploadedImage || artifact.imageUrl;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container py-4 flex items-center gap-4">
          <Button
            onClick={() => setLocation('/museum')}
            variant="ghost"
            size="sm"
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Museum
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Image section */}
          <div className="lg:col-span-2">
            <div className="archive-card overflow-hidden">
              {/* Image display */}
              <div className="relative w-full bg-muted aspect-square flex items-center justify-center overflow-hidden group">
                {displayImage ? (
                  <>
                    <img
                      src={displayImage}
                      alt={artifact.title}
                      className="w-full h-full object-cover"
                    />
                    {uploadedImage && (
                      <button
                        onClick={() => {
                          setUploadedImage(null);
                          setImagePreview(null);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded border border-border transition-colors"
                        aria-label="Remove image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </>
                ) : (
                  <div className="text-center">
                    <div className="text-6xl mb-4">📷</div>
                    <p className="text-muted-foreground mb-4">No image uploaded yet</p>
                  <label className="cursor-pointer block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Upload Image
                    </div>
                  </label>
                  </div>
                )}
              </div>

              {/* Upload button if image exists */}
              {displayImage && (
                <div className="p-4 border-t border-border">
                  <label className="cursor-pointer block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="w-full px-4 py-2 border border-border rounded-sm bg-background text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Replace Image
                    </div>
                  </label>
                </div>
              )}
            </div>

            {/* Caption */}
            {artifact.caption && (
              <div className="mt-6 p-4 bg-muted/50 rounded-sm border border-border">
                <p className="text-sm italic text-foreground">
                  {artifact.caption}
                </p>
              </div>
            )}
          </div>

          {/* Information section */}
          <div className="lg:col-span-1">
            {/* Type badge */}
            <div className={`inline-block px-3 py-1 rounded text-xs font-semibold border mb-4 ${typeColors[artifact.type]}`}>
              {artifact.type.toUpperCase()}
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl font-normal text-primary mb-4">
              {artifact.title}
            </h1>

            {/* Key info */}
            <div className="archive-card p-6 mb-6">
              <div className="space-y-3">
                <div>
                  <div className="archive-label mb-1">DATE</div>
                  <p className="text-foreground">{artifact.date}</p>
                </div>
                
                {artifact.photographer && (
                  <div>
                    <div className="archive-label mb-1">PHOTOGRAPHER</div>
                    <p className="text-foreground">{artifact.photographer}</p>
                  </div>
                )}

                <div>
                  <div className="archive-label mb-1">CATEGORY</div>
                  <p className="text-foreground">{artifact.category}</p>
                </div>

                <div>
                  <div className="archive-label mb-1">CITATION</div>
                  <p className="text-sm font-mono text-foreground">{artifact.citation}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            {artifact.tags.length > 0 && (
              <div className="archive-card p-6">
                <h3 className="archive-label mb-3 block">TAGS</h3>
                <div className="flex flex-wrap gap-2">
                  {artifact.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full description */}
        <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="archive-card p-8">
              <h2 className="font-serif text-2xl font-normal text-primary mb-4">
                Description
              </h2>
              <p className="text-foreground mb-4 leading-relaxed">
                {artifact.description}
              </p>
            </div>

            <div className="archive-card p-8 mt-6">
              <h2 className="font-serif text-2xl font-normal text-primary mb-4">
                Historical Context
              </h2>
              <p className="text-foreground leading-relaxed">
                {artifact.historicalContext}
              </p>
            </div>
          </div>

          {/* Key facts sidebar */}
          <div className="lg:col-span-1">
            <div className="archive-card p-6 h-fit">
              <h3 className="archive-label mb-4 block font-semibold">KEY FACTS</h3>
              <ul className="space-y-3">
                {artifact.keyFacts.map((fact, idx) => (
                  <li key={idx} className="text-sm text-foreground flex gap-3">
                    <span className="text-primary font-bold flex-shrink-0">→</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-border">
          <Button
            onClick={() => setLocation('/museum')}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Return to Museum
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container py-8">
          <div className="text-center text-xs text-muted-foreground">
            <p>© 2024 Juno Beach Museum Exhibit | Created for CHC 2D1 Canadian History</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
