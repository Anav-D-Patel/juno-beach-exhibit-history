import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function Citations() {
  const [, setLocation] = useLocation();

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
                Primary Source Citations & Credits
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-border rounded-full h-1">
            <div
              className="bg-primary h-1 rounded-full"
              style={{ width: '100%' }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-12">
        <div className="max-w-4xl">
          <h2 className="font-serif text-3xl font-normal text-primary mb-8">
            Citations & Primary Source Credits
          </h2>

          <div className="archive-card p-8 mb-8">
            <h3 className="font-serif text-xl font-semibold text-primary mb-6">
              Primary Source Archives
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">National Archives of Canada</h4>
                <p className="text-muted-foreground text-sm mb-2">
                  Department of National Defence photographs and war records
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• PA-128791: 1st Hussars tanks and 7th Infantry Brigade at Courseulles-sur-Mer</li>
                  <li>• PA-132651: Royal Winnipeg Rifles in assault landing craft</li>
                  <li>• PA-132790: Landing Craft Assault approaching Juno Beach</li>
                  <li>• PA-132725: Queen's Own Rifles at Bernières-sur-Mer</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Library and Archives Canada</h4>
                <p className="text-muted-foreground text-sm mb-2">
                  Canadian War Experience Collection and war diaries
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Canadian War Diaries of the Normandy Campaign</li>
                  <li>• Royal Winnipeg Rifles War Diary, June 6, 1944</li>
                  <li>• Queen's Own Rifles War Diary, June 6, 1944</li>
                  <li>• Regina Rifle Regiment War Diary, June 6, 1944</li>
                  <li>• Le Régiment de la Chaudière War Diary, June 6, 1944</li>
                  <li>• Soldier letters and personal correspondence</li>
                  <li>• Canadian WWII Propaganda Posters Collection</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Canadian War Museum</h4>
                <p className="text-muted-foreground text-sm mb-2">
                  Military service records and unit histories
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Unit war diaries and battle reports</li>
                  <li>• Military service records and personnel files</li>
                  <li>• Photographs and archival materials</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Juno Beach Centre</h4>
                <p className="text-muted-foreground text-sm mb-2">
                  Located in Courseulles-sur-Mer, France
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Permanent exhibition materials and photographs</li>
                  <li>• Primary source documents and artifacts</li>
                  <li>• Oral histories and personal accounts</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="archive-card p-8 mb-8">
            <h3 className="font-serif text-xl font-semibold text-primary mb-6">
              Key Photographers & Documentarians
            </h3>
            
            <ul className="space-y-3 text-sm text-foreground">
              <li><span className="font-semibold">Dennis Sullivan</span> - War photographer, National Archives of Canada</li>
              <li><span className="font-semibold">Ken Bell</span> - War photographer, National Archives of Canada</li>
              <li><span className="font-semibold">Frank L. Dubervill</span> - War photographer, National Archives of Canada</li>
              <li><span className="font-semibold">Official War Correspondents</span> - Department of National Defence</li>
            </ul>
          </div>

          <div className="archive-card p-8 mb-8">
            <h3 className="font-serif text-xl font-semibold text-primary mb-6">
              Historical References & Secondary Sources
            </h3>
            
            <ul className="space-y-2 text-sm text-foreground list-disc list-inside">
              <li>Juno Beach Centre. "D-Day: Juno Beach." Accessed 2024.</li>
              <li>Library and Archives Canada. "Canadian War Experience Collection." Accessed 2024.</li>
              <li>Canadian War Museum. "D-Day and Normandy Campaign." Accessed 2024.</li>
              <li>National Archives of Canada. "Department of National Defence Photographs." Accessed 2024.</li>
              <li>Veterans Affairs Canada. "Canadian Military History: World War II." Accessed 2024.</li>
            </ul>
          </div>

          <div className="archive-card p-8 mb-8 bg-secondary/5">
            <h3 className="font-serif text-xl font-semibold text-primary mb-4">
              About This Exhibit
            </h3>
            
            <p className="text-foreground mb-4">
              This online museum exhibit was created for the CHC 2D1 Canadian History assignment on WWII Canada. The exhibit focuses on the Canadian military experience on D-Day, June 6, 1944, at Juno Beach in Normandy, France.
            </p>
            
            <p className="text-foreground mb-4">
              All materials presented are primary sources—original documents, photographs, letters, and artifacts from the time period. These sources have been carefully selected and contextualized to provide an immersive historical experience that honors the sacrifice of Canadian soldiers and civilians during World War II.
            </p>
            
            <p className="text-foreground">
              The exhibit aims to preserve the memory of the 45,000 Canadians who died in WWII, and the 381 Canadian soldiers who gave their lives on D-Day. Through primary sources and historical analysis, we seek to understand the Canadian experience of this pivotal moment in history.
            </p>
          </div>

          <div className="flex gap-4 mb-8">
            <Button
              onClick={() => setLocation('/')}
              variant="outline"
              size="lg"
            >
              Return to Exhibit
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container py-8">
          <div className="text-center text-xs text-muted-foreground">
            <p>© 2024 Juno Beach Museum Exhibit | Created for CHC 2D1 Canadian History</p>
            <p className="mt-2">All primary sources are from official Canadian archives and museums</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
