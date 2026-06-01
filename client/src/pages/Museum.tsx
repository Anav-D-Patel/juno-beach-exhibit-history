import { useState } from 'react';
import { artifactCollections, getAllArtifacts, Artifact } from '@/data/artifacts';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ChevronRight, Search } from 'lucide-react';

export default function Museum() {
  const [, setLocation] = useLocation();
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const allArtifacts = getAllArtifacts();
  
  let displayedArtifacts = allArtifacts;
  
  if (selectedCollection) {
    const collection = artifactCollections.find(c => c.id === selectedCollection);
    displayedArtifacts = collection?.artifacts || [];
  }
  
  if (searchTerm) {
    displayedArtifacts = displayedArtifacts.filter(artifact =>
      artifact.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artifact.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artifact.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero section */}
      <div className="relative h-80 overflow-hidden border-b border-border">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663718408144/TRK9ykYiyM8Co5zvAAeX48/juno-beach-hero-DsNxAChFmFWsMGLU6BNrKN.webp"
          alt="D-Day landing at Juno Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <h1 className="font-serif text-5xl font-semibold text-white mb-2">
            Museum Gallery
          </h1>
          <p className="text-white/90">
            Browse primary sources and artifacts from D-Day
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="container py-12">
        {/* Search bar */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search artifacts by title, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-sm bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Map link */}
        <div className="mb-8 p-6 bg-primary/5 border border-primary/20 rounded-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-primary mb-1">Interactive Map</h3>
              <p className="text-sm text-muted-foreground">Explore the 5 D-Day landing zones and unit positions at Juno Beach</p>
            </div>
            <Button onClick={() => setLocation('/map')} className="gap-2">
              View Map
            </Button>
          </div>
        </div>

        {/* Collections navigation */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl font-normal text-primary mb-4">
            Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <Button
              onClick={() => setSelectedCollection(null)}
              variant={selectedCollection === null ? 'default' : 'outline'}
              className="justify-start text-left h-auto py-4 px-4"
            >
              <div>
                <div className="font-semibold">All Artifacts</div>
                <div className="text-xs text-muted-foreground">
                  {allArtifacts.length} items
                </div>
              </div>
            </Button>
            
            {artifactCollections.map((collection) => (
              <Button
                key={collection.id}
                onClick={() => setSelectedCollection(collection.id)}
                variant={selectedCollection === collection.id ? 'default' : 'outline'}
                className="justify-start text-left h-auto py-4 px-4"
              >
                <div>
                  <div className="font-semibold">{collection.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {collection.artifacts.length} items
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Artifacts grid */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl font-normal text-primary mb-6">
            {selectedCollection 
              ? artifactCollections.find(c => c.id === selectedCollection)?.title 
              : 'All Artifacts'}
          </h2>

          {displayedArtifacts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No artifacts found matching your search.</p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCollection(null);
                }}
                variant="outline"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedArtifacts.map((artifact) => (
                <ArtifactCard
                  key={artifact.id}
                  artifact={artifact}
                  onView={() => setLocation(`/artifact/${artifact.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container py-8">
          <div className="text-center text-xs text-muted-foreground">
            <p>© 2024 Juno Beach Museum Exhibit | Created for CHC 2D1 Canadian History</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface ArtifactCardProps {
  artifact: Artifact;
  onView: () => void;
}

function ArtifactCard({ artifact, onView }: ArtifactCardProps) {
  const typeColors: Record<string, string> = {
    photo: 'bg-blue-50 text-blue-900 border-blue-200',
    letter: 'bg-amber-50 text-amber-900 border-amber-200',
    document: 'bg-slate-50 text-slate-900 border-slate-200',
    poster: 'bg-red-50 text-red-900 border-red-200',
    map: 'bg-green-50 text-green-900 border-green-200',
    artifact: 'bg-purple-50 text-purple-900 border-purple-200',
  };

  return (
    <button
      onClick={onView}
      className="archive-card overflow-hidden text-left transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer group"
    >
      {/* Image placeholder or actual image */}
      <div className="relative w-full aspect-square bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
        {artifact.imageUrl ? (
          <img
            src={artifact.imageUrl}
            alt={artifact.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📷</div>
              <p className="text-xs text-muted-foreground">Add image</p>
            </div>
          </div>
        )}
        
        {/* Type badge */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold border ${typeColors[artifact.type]}`}>
          {artifact.type.toUpperCase()}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-primary mb-2 line-clamp-2">
          {artifact.title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {artifact.description}
        </p>

        <div className="archive-label text-xs mb-3">
          {artifact.date}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {artifact.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded"
            >
              {tag}
            </span>
          ))}
          {artifact.tags.length > 2 && (
            <span className="inline-block px-2 py-1 text-muted-foreground text-xs">
              +{artifact.tags.length - 2}
            </span>
          )}
        </div>

        {/* View button */}
        <Button
          onClick={onView}
          variant="outline"
          size="sm"
          className="w-full gap-2 group"
        >
          View Details
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </button>
  );
}
