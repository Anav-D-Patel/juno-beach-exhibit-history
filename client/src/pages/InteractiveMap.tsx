import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronLeft, MapPin } from 'lucide-react';

interface LandingZone {
  id: string;
  name: string;
  code: string;
  units: string[];
  description: string;
  objectives: string[];
  casualties: string;
  position: { x: number; y: number };
  color: string;
}

const landingZones: LandingZone[] = [
  {
    id: 'sword',
    name: 'Sword Beach',
    code: 'SWORD',
    units: ['British 3rd Division', 'French Commandos'],
    description: 'The easternmost landing zone, assigned to British forces. French commandos landed here to secure the eastern flank.',
    objectives: ['Secure Ouistreham', 'Link with airborne forces', 'Establish beachhead'],
    casualties: 'British: ~630 | French: ~120',
    position: { x: 85, y: 45 },
    color: 'bg-blue-500'
  },
  {
    id: 'juno',
    name: 'Juno Beach',
    code: 'JUNO',
    units: ['Canadian 3rd Division', 'Royal Winnipeg Rifles', 'Queen\'s Own Rifles', 'Regina Rifles', 'Chaudière Regiment'],
    description: 'The Canadian sector between Sword and Gold beaches. This was the most heavily defended sector, but Canadian forces advanced further inland than any other Allied nation on D-Day.',
    objectives: ['Capture Bernières-sur-Mer', 'Advance to Caen', 'Link with British forces'],
    casualties: 'Canadian: 381 killed, 1,074 wounded',
    position: { x: 65, y: 50 },
    color: 'bg-red-500'
  },
  {
    id: 'gold',
    name: 'Gold Beach',
    code: 'GOLD',
    units: ['British 50th Division'],
    description: 'Assigned to British forces between Juno and Omaha. British forces faced moderate resistance and made steady progress inland.',
    objectives: ['Capture Bayeux', 'Link with American forces', 'Establish beachhead'],
    casualties: 'British: ~413',
    position: { x: 45, y: 55 },
    color: 'bg-yellow-500'
  },
  {
    id: 'omaha',
    name: 'Omaha Beach',
    code: 'OMAHA',
    units: ['US 1st Army', 'US V Corps'],
    description: 'The westernmost American landing zone. Omaha Beach was the bloodiest beach on D-Day due to strong German defenses and rough seas.',
    objectives: ['Secure beachhead', 'Link with Utah Beach', 'Advance inland'],
    casualties: 'American: ~2,400',
    position: { x: 25, y: 60 },
    color: 'bg-green-500'
  },
  {
    id: 'utah',
    name: 'Utah Beach',
    code: 'UTAH',
    units: ['US 7th Corps', 'US 4th Division'],
    description: 'The westernmost landing zone, assigned to American forces. Despite initial confusion, US forces secured the beach and linked with airborne troops.',
    objectives: ['Secure beachhead', 'Link with airborne forces', 'Advance inland'],
    casualties: 'American: ~197',
    position: { x: 10, y: 70 },
    color: 'bg-purple-500'
  }
];

export default function InteractiveMap() {
  const [, setLocation] = useLocation();
  const [selectedZone, setSelectedZone] = useState<LandingZone | null>(landingZones[1]); // Default to Juno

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
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl font-normal text-primary mb-2">
            D-Day Landing Zones
          </h1>
          <p className="text-muted-foreground mb-8">
            Click on a landing zone to learn more about the units, objectives, and casualties
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2">
              <div className="archive-card p-6 bg-gradient-to-b from-blue-50 to-blue-100">
                <div className="relative w-full aspect-video bg-blue-200 rounded overflow-hidden border-2 border-blue-300">
                  {/* Simplified map representation */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    {/* Water */}
                    <rect width="100" height="100" fill="#87CEEB" />

                    {/* Beach line */}
                    <line x1="0" y1="40" x2="100" y2="40" stroke="#D2B48C" strokeWidth="3" />

                    {/* Land */}
                    <rect x="0" y="0" width="100" height="40" fill="#90EE90" opacity="0.6" />

                    {/* Landing zones with labels */}
                    {landingZones.map((zone) => (
                      <g key={zone.id}>
                        {/* Zone marker circle */}
                        <circle
                          cx={zone.position.x}
                          cy={zone.position.y}
                          r="5"
                          fill={zone.color === 'bg-blue-500' ? '#3B82F6' : 
                                zone.color === 'bg-red-500' ? '#EF4444' :
                                zone.color === 'bg-yellow-500' ? '#FBBF24' :
                                zone.color === 'bg-green-500' ? '#10B981' : '#A855F7'}
                          opacity="0.8"
                          className="cursor-pointer hover:opacity-100 transition-opacity"
                          onClick={() => setSelectedZone(zone)}
                        />
                        {/* Zone label */}
                        <text
                          x={zone.position.x}
                          y={zone.position.y - 8}
                          textAnchor="middle"
                          fontSize="3"
                          fill="black"
                          fontWeight="bold"
                          className="cursor-pointer pointer-events-none"
                        >
                          {zone.code}
                        </text>
                      </g>
                    ))}
                  </svg>

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/95 p-3 rounded border border-gray-300 text-xs">
                    <div className="font-semibold mb-2">Landing Zones</div>
                    <div className="space-y-1">
                      {landingZones.map((zone) => (
                        <div key={zone.id} className="flex items-center gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${zone.color}`}
                          />
                          <span>{zone.code}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-4 text-center">
                  Click on a landing zone to view details
                </p>
              </div>
            </div>

            {/* Zone details */}
            <div className="lg:col-span-1">
              {selectedZone ? (
                <div className="archive-card p-6 sticky top-24">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-4 h-4 rounded-full ${selectedZone.color}`}
                    />
                    <h2 className="font-serif text-2xl font-normal text-primary">
                      {selectedZone.name}
                    </h2>
                  </div>

                  <div className="archive-label mb-3 block">
                    SECTOR CODE: {selectedZone.code}
                  </div>

                  <p className="text-sm text-foreground mb-4 leading-relaxed">
                    {selectedZone.description}
                  </p>

                  <div className="mb-4">
                    <h3 className="archive-label mb-2 block">UNITS</h3>
                    <ul className="text-sm space-y-1">
                      {selectedZone.units.map((unit, idx) => (
                        <li key={idx} className="text-foreground flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{unit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h3 className="archive-label mb-2 block">OBJECTIVES</h3>
                    <ul className="text-sm space-y-1">
                      {selectedZone.objectives.map((obj, idx) => (
                        <li key={idx} className="text-foreground flex gap-2">
                          <span className="text-primary">✓</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-red-50 border border-red-200 rounded">
                    <h3 className="archive-label mb-1 block text-red-900">CASUALTIES</h3>
                    <p className="text-sm text-red-900 font-semibold">
                      {selectedZone.casualties}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="archive-card p-6 text-center">
                  <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    Click on a landing zone to view details
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Landing zones grid */}
          <div className="mt-12">
            <h2 className="font-serif text-2xl font-normal text-primary mb-6">
              All Landing Zones
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {landingZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`archive-card p-4 text-left transition-all ${
                    selectedZone?.id === zone.id
                      ? 'ring-2 ring-primary'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${zone.color}`} />
                    <h3 className="font-semibold text-sm">{zone.code}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {zone.name}
                  </p>
                  <p className="text-xs text-foreground">
                    {zone.units.length} unit{zone.units.length !== 1 ? 's' : ''}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Historical context */}
          <div className="mt-12 archive-card p-8">
            <h2 className="font-serif text-2xl font-normal text-primary mb-4">
              D-Day Landing Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-primary mb-2">Operation Overlord</h3>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  D-Day (June 6, 1944) was the largest amphibious invasion in history. Five landing zones were established along a 50-mile stretch of the Normandy coast. Over 150,000 Allied troops landed on the first day, with approximately 14,000 Canadian troops landing at Juno Beach.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">Canadian Contribution</h3>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  Canadian forces at Juno Beach advanced further inland than any other Allied nation on D-Day. Despite facing the most heavily defended sector, Canadian troops captured their objectives and pushed 5 kilometers inland by day's end. The sacrifice of 381 Canadian soldiers on D-Day was part of the larger victory that would eventually liberate Western Europe.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-border flex gap-4">
            <Button
              onClick={() => setLocation('/museum')}
              variant="outline"
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Museum
            </Button>
          </div>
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
