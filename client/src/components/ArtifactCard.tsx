import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ArtifactCardProps {
  title: string;
  type: 'photo' | 'letter' | 'document' | 'poster' | 'map';
  description: string;
  caption: string;
  citation: string;
  date: string;
  photographer?: string;
  onViewImage?: () => void;
  isExpanded?: boolean;
}

export function ArtifactCard({
  title,
  type,
  description,
  caption,
  citation,
  date,
  photographer,
  onViewImage,
  isExpanded = false,
}: ArtifactCardProps) {
  const [expanded, setExpanded] = useState(isExpanded);

  const typeColors: Record<string, string> = {
    photo: 'bg-blue-50 text-blue-900 border-blue-200',
    letter: 'bg-amber-50 text-amber-900 border-amber-200',
    document: 'bg-slate-50 text-slate-900 border-slate-200',
    poster: 'bg-red-50 text-red-900 border-red-200',
    map: 'bg-green-50 text-green-900 border-green-200',
  };

  return (
    <div className="archive-card overflow-hidden transition-all duration-300">
      {/* Header with artifact type */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className={`inline-block px-3 py-1 rounded text-xs font-semibold border mb-3 ${typeColors[type]}`}>
              {type.toUpperCase()} PRIMARY SOURCE
            </div>
            <h3 className="font-serif text-lg font-normal text-primary">
              {title}
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0"
          >
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </Button>
        </div>

        {/* Quick info */}
        <p className="text-sm text-muted-foreground mb-3">
          {description}
        </p>

        <div className="archive-label space-y-1 text-xs">
          <div>
            <span className="font-semibold">DATE:</span> {date}
          </div>
          {photographer && (
            <div>
              <span className="font-semibold">PHOTOGRAPHER:</span> {photographer}
            </div>
          )}
        </div>
      </div>

      {/* Expandable content */}
      {expanded && (
        <div className="p-6 bg-muted/20 border-t border-border space-y-4 animate-in fade-in duration-300">
          {/* Caption */}
          <div>
            <h4 className="archive-label mb-2 block">CAPTION</h4>
            <p className="text-sm italic text-foreground leading-relaxed">
              {caption}
            </p>
          </div>

          {/* Citation */}
          <div>
            <h4 className="archive-label mb-2 block">ARCHIVAL REFERENCE</h4>
            <p className="text-sm font-mono text-foreground">
              {citation}
            </p>
          </div>

          {/* View button */}
          {onViewImage && (
            <Button
              onClick={onViewImage}
              className="w-full mt-4"
              variant="outline"
            >
              View Full Image
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
