import { Button } from '@/components/ui/button';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  isActive?: boolean;
}

interface InteractiveTimelineProps {
  events: TimelineEvent[];
  onEventClick?: (index: number) => void;
  currentIndex?: number;
}

export function InteractiveTimeline({
  events,
  onEventClick,
  currentIndex = 0,
}: InteractiveTimelineProps) {
  return (
    <div className="relative py-8">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary to-transparent" />

      {/* Events */}
      <div className="space-y-6">
        {events.map((event, idx) => (
          <Button
            key={idx}
            onClick={() => onEventClick?.(idx)}
            variant="ghost"
            className={`w-full text-left pl-24 pr-4 py-4 rounded-sm transition-all duration-300 ${
              idx === currentIndex
                ? 'bg-primary/10 border-l-4 border-primary'
                : 'hover:bg-muted'
            }`}
          >
            {/* Timeline dot */}
            <div
              className={`absolute left-4 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-primary border-primary scale-125'
                  : 'bg-background border-primary'
              }`}
            />

            {/* Content */}
            <div className="flex-1">
              <div className="archive-label mb-1">
                {event.time}
              </div>
              <h4 className="font-serif text-sm font-semibold text-foreground mb-1">
                {event.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {event.description}
              </p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
