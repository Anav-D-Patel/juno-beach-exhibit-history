import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ArrowRight, MapPin, Users, BookOpen } from 'lucide-react';

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden border-b border-border">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663718408144/TRK9ykYiyM8Co5zvAAeX48/juno-beach-hero-DsNxAChFmFWsMGLU6BNrKN.webp"
          alt="D-Day landing at Juno Beach"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
        
        <div className="relative z-10 container text-center text-white max-w-3xl mx-auto px-4">
          <div className="archive-label mb-6 text-white/80">
            CHC 2D1 CANADIAN HISTORY
          </div>
          <h1 className="font-serif text-6xl md:text-7xl font-semibold mb-6 leading-tight">
            Juno Beach
          </h1>
          <h2 className="font-serif text-3xl md:text-4xl font-normal mb-8 text-white/90">
            Canada's D-Day
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            An interactive museum exhibit exploring Canada's military experience on June 6, 1944, through primary historical sources and archival documents.
          </p>
          
          <Button
            onClick={() => setLocation('/exhibit')}
            size="lg"
            className="gap-3 text-base"
          >
            Enter the Exhibit
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* About section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-normal text-primary mb-8">
            About This Exhibit
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="archive-card p-8">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">Juno Beach</h3>
              <p className="text-sm text-muted-foreground">
                One of five landing zones on D-Day, assigned to Canadian forces. A 8-kilometer stretch of Normandy coast that became a symbol of Canadian courage and sacrifice.
              </p>
            </div>

            <div className="archive-card p-8">
              <Users className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">Canadian Forces</h3>
              <p className="text-sm text-muted-foreground">
                14,000 Canadian troops landed on D-Day. 381 were killed, 1,074 wounded. Canadian forces advanced further inland than any other Allied nation.
              </p>
            </div>

            <div className="archive-card p-8">
              <BookOpen className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-3">Primary Sources</h3>
              <p className="text-sm text-muted-foreground">
                All materials in this exhibit are primary sources: photographs, letters, documents, and artifacts from 1944, sourced from official Canadian archives.
              </p>
            </div>
          </div>

          <div className="archive-card p-8 bg-secondary/5">
            <h3 className="font-serif text-2xl font-normal text-primary mb-4">
              What You'll Explore
            </h3>
            <p className="text-foreground mb-4 leading-relaxed">
              This interactive museum exhibit features 20 slides covering all aspects of Canada's D-Day experience:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-foreground">
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Military units and their roles (RWR, Queen's Own, Regina Rifles, Chaudière)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>German defensive positions and the Atlantic Wall</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Naval and air support operations</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Soldiers' personal letters and accounts</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Home front experience and propaganda</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>The human cost and legacy of D-Day</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-primary/5 border-y border-border py-16">
        <div className="container text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-normal text-primary mb-4">
            Ready to Explore?
          </h2>
          <p className="text-foreground mb-8">
            Navigate through 20 interactive slides featuring primary sources, historical analysis, and archival documents. Use arrow keys or buttons to navigate.
          </p>
          <Button
            onClick={() => setLocation('/exhibit')}
            size="lg"
            className="gap-2"
          >
            Start the Exhibit
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container py-8">
          <div className="text-center text-xs text-muted-foreground">
            <p>© 2024 Juno Beach Museum Exhibit | Created for CHC 2D1 Canadian History</p>
            <p className="mt-2">Primary sources from National Archives of Canada, Canadian War Museum, and Juno Beach Centre</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
