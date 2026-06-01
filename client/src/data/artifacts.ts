export interface Artifact {
  id: string;
  title: string;
  type: 'photo' | 'letter' | 'document' | 'poster' | 'map' | 'artifact';
  category: string;
  description: string;
  caption: string;
  citation: string;
  date: string;
  photographer?: string;
  imageUrl?: string;
  tags: string[];
  historicalContext: string;
  keyFacts: string[];
}

export interface ExhibitCollection {
  id: string;
  title: string;
  description: string;
  artifacts: Artifact[];
}

export const artifactCollections: ExhibitCollection[] = [
  {
    id: 'military-units',
    title: 'Canadian Military Units',
    description: 'The regiments and brigades that landed on Juno Beach',
    artifacts: [
      {
        id: 'rwr-001',
        title: 'Royal Winnipeg Rifles Landing',
        type: 'photo',
        category: 'Military Units',
        description: 'Soldiers of the Royal Winnipeg Rifles in their assault landing craft',
        caption: 'The Royal Winnipeg Rifles, nicknamed the "Little Black Devils," landing at Mike Red sector at 0749 hours',
        citation: 'National Archives of Canada, PA-132790',
        date: 'June 6, 1944',
        photographer: 'Dennis Sullivan',
        tags: ['RWR', 'landing', 'infantry', 'D-Day'],
        historicalContext: 'The Royal Winnipeg Rifles were a veteran unit with a proud history. On D-Day, they landed with approximately 650 men and suffered 128 casualties.',
        keyFacts: [
          'Landed at 0749 hours',
          '128 casualties on D-Day',
          'Advanced 5 km inland by day\'s end',
          'Part of 7th Infantry Brigade'
        ]
      },
      {
        id: 'qor-001',
        title: 'Queen\'s Own Rifles at Bernières',
        type: 'photo',
        category: 'Military Units',
        description: 'The Queen\'s Own Rifles running across Juno Beach',
        caption: 'Men of the Queen\'s Own Rifles advancing across the beach toward German defensive positions',
        citation: 'National Archives of Canada, PA-132725',
        date: 'June 6, 1944',
        photographer: 'Frank L. Dubervill',
        tags: ['Queen\'s Own', 'Bernières', 'beach assault', 'infantry'],
        historicalContext: 'The Queen\'s Own Rifles landed at Bernières-sur-Mer as part of the 8th Infantry Brigade. They had to run approximately 200 meters across open beach under machine-gun fire.',
        keyFacts: [
          'Landed with 888 men',
          '143 casualties on D-Day',
          'Captured Bernières-sur-Mer',
          'Reached inland objectives by late afternoon'
        ]
      },
      {
        id: 'regina-001',
        title: 'Regina Rifle Regiment',
        type: 'document',
        category: 'Military Units',
        description: 'War diary of the Regina Rifles showing their advance inland',
        caption: 'The Regina Rifles established the "Elm" Line defensive position after advancing 5 km inland',
        citation: 'Regina Rifle Regiment War Diary, Canadian War Museum',
        date: 'June 6, 1944',
        tags: ['Regina Rifles', 'war diary', 'defensive positions', 'Elm Line'],
        historicalContext: 'The Regina Rifles landed at Nan Green sector and established a crucial defensive line that would hold against German counterattacks throughout the Battle of Normandy.',
        keyFacts: [
          'Landed with 520 men',
          '110 casualties on D-Day',
          'Established the "Elm" Line',
          'Held against German counterattacks'
        ]
      },
      {
        id: 'chaudiere-001',
        title: 'Le Régiment de la Chaudière',
        type: 'photo',
        category: 'Military Units',
        description: 'The only French-speaking Canadian unit to land on Juno Beach',
        caption: 'Le Régiment de la Chaudière soldiers landing at Bernières-sur-Mer',
        citation: 'National Archives of Canada, Department of National Defence',
        date: 'June 6, 1944',
        tags: ['Chaudière', 'French-Canadian', 'Bernières', 'Quebec'],
        historicalContext: 'Le Régiment de la Chaudière was the only French-speaking Canadian unit to land on Juno Beach. For these soldiers, the invasion had an additional dimension—they were liberating the ancestral homeland of French Canada.',
        keyFacts: [
          'Only French-speaking unit on Juno Beach',
          '735 men landed',
          '106 D-Day casualties',
          'Forced to remain on beach for one hour under fire'
        ]
      }
    ]
  },
  {
    id: 'german-defenses',
    title: 'German Defensive Positions',
    description: 'The Atlantic Wall and German fortifications at Juno Beach',
    artifacts: [
      {
        id: 'atlantic-wall-001',
        title: 'Atlantic Wall Obstacles',
        type: 'photo',
        category: 'German Defenses',
        description: 'Belgian gates, hedgehogs, and anti-tank mines on Juno Beach',
        caption: 'The Atlantic Wall featured multiple layers of defenses designed to prevent any Allied landing',
        citation: 'National Archives of Canada, War Department photographs',
        date: 'June 1944',
        tags: ['Atlantic Wall', 'obstacles', 'defenses', 'mines'],
        historicalContext: 'The Atlantic Wall stretched along the coast of occupied France. Over 300,000 obstacles were installed along the Normandy coast, including 10-foot-high steel-framed structures called Belgian gates.',
        keyFacts: [
          'Over 300,000 obstacles installed',
          'Constructed between 1942-1944',
          'Included bunkers and pillboxes',
          'Despite appearance, not fully manned'
        ]
      },
      {
        id: '88mm-gun-001',
        title: '88mm Anti-Tank Gun Emplacement',
        type: 'photo',
        category: 'German Defenses',
        description: 'A German 88mm anti-tank gun position on Juno Beach',
        caption: 'German defensive positions like this 88mm gun were meant to stop the invasion',
        citation: 'National Archives of Canada, War Department photographs',
        date: 'June 6, 1944',
        tags: ['88mm gun', 'anti-tank', 'German', 'defenses'],
        historicalContext: 'The 88mm gun was one of the most effective anti-tank weapons of WWII. German defensive positions on Juno Beach included 88mm anti-tank guns, machine-gun nests, and artillery positions.',
        keyFacts: [
          'One of most effective anti-tank weapons',
          'German defenses understaffed in many sectors',
          'Quickly overwhelmed by Canadian assault',
          'Many positions silenced by artillery'
        ]
      }
    ]
  },
  {
    id: 'equipment-technology',
    title: 'Equipment & Technology',
    description: 'Military equipment and technology used on D-Day',
    artifacts: [
      {
        id: 'dd-tank-001',
        title: 'DD Tank (Duplex Drive)',
        type: 'photo',
        category: 'Equipment',
        description: 'Sherman tank equipped with flotation devices for amphibious landing',
        caption: 'DD tanks were equipped with canvas flotation screens that allowed them to "swim" to the beach',
        citation: 'National Archives of Canada, War Department photographs',
        date: 'June 6, 1944',
        tags: ['DD tank', 'Sherman', 'armor', 'innovation'],
        historicalContext: 'The DD (Duplex Drive) tank was an innovative but ultimately flawed piece of technology. The rough seas on D-Day rendered many of these tanks useless.',
        keyFacts: [
          'Only 40 of 176 DD tanks reached Canadian sector',
          'Canvas flotation screen was fragile',
          'Many sank in rough seas',
          'Loss of tank support increased infantry casualties'
        ]
      },
      {
        id: 'lcm-001',
        title: 'Landing Craft Assault (LCA)',
        type: 'photo',
        category: 'Equipment',
        description: 'LCA approaching Juno Beach with Canadian soldiers',
        caption: 'Soldiers of the 7th Infantry Brigade in their assault landing craft, heading toward Juno Beach at dawn',
        citation: 'National Archives of Canada, PA-132790',
        date: 'June 6, 1944',
        photographer: 'Dennis Sullivan',
        tags: ['landing craft', 'LCA', 'amphibious', 'transport'],
        historicalContext: 'Landing Craft Assault (LCA) were small, fast landing craft designed to transport infantry to the beach. The crossing of the English Channel was rough, with waves reaching two meters high.',
        keyFacts: [
          'Designed for infantry transport',
          'Crossing took several hours',
          'Rough seas caused seasickness',
          'Soldiers packed in crowded conditions'
        ]
      }
    ]
  },
  {
    id: 'personal-accounts',
    title: 'Personal Accounts & Letters',
    description: 'Letters and accounts from soldiers and civilians',
    artifacts: [
      {
        id: 'letter-001',
        title: 'Soldier\'s Letter Home',
        type: 'letter',
        category: 'Personal Accounts',
        description: 'Handwritten letter from a Canadian soldier dated June 4, 1944',
        caption: 'Soldiers wrote letters to their families before the invasion, expressing their hopes and fears',
        citation: 'Library and Archives Canada, Canadian War Experience Collection',
        date: 'June 4, 1944',
        tags: ['letter', 'personal', 'family', 'pre-invasion'],
        historicalContext: 'Soldiers wrote letters to their families before the invasion, knowing that they might not survive. Many soldiers who wrote letters like this one would not survive the Battle of Normandy.',
        keyFacts: [
          'Soldiers allowed to write before invasion',
          'Many letters never sent',
          'Express range of emotions',
          'Over 45,000 Canadians died in WWII'
        ]
      },
      {
        id: 'civilian-001',
        title: 'French Civilian Encounter',
        type: 'photo',
        category: 'Personal Accounts',
        description: 'French civilians meeting Canadian soldiers in Bernières-sur-Mer',
        caption: 'French civilians emerged from hiding to greet their liberators',
        citation: 'National Archives of Canada, PA-132725',
        date: 'June 6, 1944',
        photographer: 'Frank L. Dubervill',
        tags: ['civilians', 'liberation', 'French', 'meeting'],
        historicalContext: 'French civilians had lived under Nazi occupation for four years. When Canadian forces landed on Juno Beach, the civilians emerged from hiding to greet their liberators.',
        keyFacts: [
          'Lived under occupation for 4 years',
          'Complex emotions of liberation',
          'Many lost family members',
          'Beginning of France\'s liberation'
        ]
      }
    ]
  },
  {
    id: 'home-front',
    title: 'Home Front & Propaganda',
    description: 'Canadian home front experience and wartime propaganda',
    artifacts: [
      {
        id: 'poster-001',
        title: 'Canadian WWII Propaganda Poster',
        type: 'poster',
        category: 'Home Front',
        description: 'Propaganda poster: "Let\'s Finish the Job!"',
        caption: 'Propaganda posters were used to maintain morale on the home front and encourage support for the war effort',
        citation: 'Library and Archives Canada, War Posters Collection',
        date: '1944',
        tags: ['propaganda', 'poster', 'morale', 'home front'],
        historicalContext: 'Canadian propaganda posters were used throughout WWII to maintain morale and encourage support for the war effort. Posters encouraged recruitment, promoted war bonds, and celebrated Canadian military achievements.',
        keyFacts: [
          'Key tool of Canadian government',
          'Encouraged recruitment and war bonds',
          'Distributed widely in newspapers',
          'Essential to maintaining public support'
        ]
      }
    ]
  },
  {
    id: 'aftermath',
    title: 'Casualties & Legacy',
    description: 'The human cost of D-Day and its lasting legacy',
    artifacts: [
      {
        id: 'casualties-001',
        title: 'D-Day Casualties',
        type: 'document',
        category: 'Aftermath',
        description: 'Record of Canadian casualties on June 6, 1944',
        caption: 'Canadian forces suffered significant casualties on D-Day',
        citation: 'National Archives of Canada, War Records',
        date: 'June 6, 1944',
        tags: ['casualties', 'losses', 'statistics', 'sacrifice'],
        historicalContext: 'Of the approximately 14,000 Canadian troops who landed on Juno Beach, 381 were killed on D-Day. Many more were wounded. The casualties were among the highest of any Allied nation on D-Day.',
        keyFacts: [
          '381 Canadian soldiers killed on D-Day',
          'Approximately 1,074 wounded',
          'Highest casualties of any Allied nation',
          'Over 5,500 casualties by end of Normandy campaign'
        ]
      },
      {
        id: 'juno-centre-001',
        title: 'Juno Beach Centre',
        type: 'photo',
        category: 'Aftermath',
        description: 'The Juno Beach Centre memorial in Courseulles-sur-Mer',
        caption: 'The Juno Beach Centre commemorates the Canadian contribution to D-Day',
        citation: 'Juno Beach Centre, Courseulles-sur-Mer, France',
        date: 'Modern',
        tags: ['memorial', 'Juno Centre', 'remembrance', 'legacy'],
        historicalContext: 'The Juno Beach Centre was established to commemorate the Canadian contribution to D-Day and the Battle of Normandy. It preserves the memory of 45,000 Canadians who died in WWII.',
        keyFacts: [
          'Established in 2003',
          'Located in Courseulles-sur-Mer, France',
          'Preserves memory of 45,000 Canadians',
          'Museum, memorial, and educational institution'
        ]
      }
    ]
  }
];

export const getAllArtifacts = (): Artifact[] => {
  return artifactCollections.flatMap(collection => collection.artifacts);
};

export const getArtifactsByCategory = (category: string): Artifact[] => {
  return getAllArtifacts().filter(artifact => artifact.category === category);
};

export const getArtifactById = (id: string): Artifact | undefined => {
  return getAllArtifacts().find(artifact => artifact.id === id);
};
