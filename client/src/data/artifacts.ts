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
      },
      {
        id: 'north-shore-001',
        title: 'North Shore Regiment',
        type: 'photo',
        category: 'Military Units',
        description: 'New Brunswick regiment that landed at Juno Beach',
        caption: 'The North Shore Regiment advancing from the beach',
        citation: 'National Archives of Canada, War Department photographs',
        date: 'June 6, 1944',
        tags: ['North Shore', 'New Brunswick', 'infantry', 'landing'],
        historicalContext: 'The North Shore Regiment was a New Brunswick unit that landed as part of the 8th Infantry Brigade. They played a crucial role in establishing the beachhead and advancing inland.',
        keyFacts: [
          'Landed with 650 men',
          '97 D-Day casualties',
          'Established defensive positions',
          'Advanced 4 km inland by evening'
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
      },
      {
        id: 'bunker-001',
        title: 'German Concrete Bunker',
        type: 'photo',
        category: 'German Defenses',
        description: 'Reinforced concrete bunker used for machine-gun defense',
        caption: 'German bunkers were constructed with thick concrete walls and multiple firing positions',
        citation: 'National Archives of Canada, War Department photographs',
        date: 'June 1944',
        tags: ['bunker', 'concrete', 'machine-gun', 'fortification'],
        historicalContext: 'German bunkers along Juno Beach were designed to provide overlapping fields of fire. Many were destroyed by Canadian artillery before the assault began.',
        keyFacts: [
          'Concrete walls up to 2 meters thick',
          'Multiple firing positions',
          'Destroyed by artillery bombardment',
          'Some still visible today'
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
      },
      {
        id: 'rifle-001',
        title: 'Lee-Enfield Rifle',
        type: 'artifact',
        category: 'Equipment',
        description: 'Standard-issue rifle for Canadian soldiers',
        caption: 'The Lee-Enfield was the primary rifle used by Canadian forces on D-Day',
        citation: 'Canadian War Museum, Equipment Collection',
        date: '1944',
        tags: ['rifle', 'Lee-Enfield', 'infantry', 'weapon'],
        historicalContext: 'The Lee-Enfield was a reliable and accurate rifle that had served the British Commonwealth since 1895. Canadian soldiers relied on this weapon throughout the war.',
        keyFacts: [
          'Accurate up to 600 meters',
          'Magazine-fed bolt-action rifle',
          'Reliable in all weather conditions',
          'Produced in Canada during WWII'
        ]
      },
      {
        id: 'grenade-001',
        title: 'Mills Bomb Hand Grenade',
        type: 'artifact',
        category: 'Equipment',
        description: 'Standard hand grenade used by Canadian forces',
        caption: 'Hand grenades were essential for clearing enemy positions',
        citation: 'Canadian War Museum, Weapons Collection',
        date: '1944',
        tags: ['grenade', 'Mills bomb', 'weapon', 'explosive'],
        historicalContext: 'The Mills bomb was a reliable hand grenade that had been in service since WWI. It was widely used by Canadian forces to clear German positions on Juno Beach.',
        keyFacts: [
          'Effective range: 30-40 meters',
          'Detonation time: 4-5 seconds',
          'Used to clear bunkers',
          'Standard issue to all soldiers'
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
      },
      {
        id: 'diary-001',
        title: 'Soldier\'s Diary Entry',
        type: 'document',
        category: 'Personal Accounts',
        description: 'Handwritten diary entry from June 6, 1944',
        caption: 'Personal accounts of the invasion from soldiers\' diaries',
        citation: 'Library and Archives Canada, Personal Papers Collection',
        date: 'June 6, 1944',
        tags: ['diary', 'personal', 'account', 'D-Day'],
        historicalContext: 'Soldiers kept diaries to record their experiences during the war. These personal accounts provide invaluable insights into what soldiers experienced on D-Day.',
        keyFacts: [
          'Written in real-time during invasion',
          'Describe fear, courage, and camaraderie',
          'Important historical documents',
          'Preserved in national archives'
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
      },
      {
        id: 'war-bonds-001',
        title: 'War Bonds Advertisement',
        type: 'poster',
        category: 'Home Front',
        description: 'Advertisement for Canadian war bonds',
        caption: 'War bonds were sold to Canadian citizens to finance the war effort',
        citation: 'Library and Archives Canada, War Finance Collection',
        date: '1944',
        tags: ['war bonds', 'financing', 'home front', 'advertisement'],
        historicalContext: 'War bonds were a crucial source of funding for the Canadian war effort. Citizens were encouraged to invest in bonds to support the troops.',
        keyFacts: [
          'Raised billions of dollars',
          'Patriotic duty to buy bonds',
          'Guaranteed return after war',
          'Widespread advertising campaigns'
        ]
      },
      {
        id: 'newspaper-001',
        title: 'D-Day Newspaper Headlines',
        type: 'document',
        category: 'Home Front',
        description: 'Canadian newspaper headlines from June 6, 1944',
        caption: 'Newspapers reported the invasion to Canadians on the home front',
        citation: 'Library and Archives Canada, Newspaper Collection',
        date: 'June 6, 1944',
        tags: ['newspaper', 'headlines', 'D-Day', 'media'],
        historicalContext: 'Canadians learned about the invasion through newspapers and radio broadcasts. The news was met with hope, anxiety, and pride in Canadian forces.',
        keyFacts: [
          'Front-page headlines across Canada',
          'Radio broadcasts reached millions',
          'Canadians gathered to hear news',
          'Celebrations and prayers throughout country'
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
      },
      {
        id: 'cemetery-001',
        title: 'Canadian War Cemetery',
        type: 'photo',
        category: 'Aftermath',
        description: 'Normandy American Cemetery with Canadian graves',
        caption: 'Thousands of Canadian soldiers are buried in cemeteries across Normandy',
        citation: 'National Archives of Canada, War Graves Collection',
        date: 'Modern',
        tags: ['cemetery', 'graves', 'remembrance', 'memorial'],
        historicalContext: 'Canadian soldiers who died on D-Day and during the Battle of Normandy are buried in cemeteries across France. These graves serve as permanent memorials to their sacrifice.',
        keyFacts: [
          'Over 2,000 Canadians buried in Normandy',
          'Maintained by Commonwealth War Graves Commission',
          'Visited by thousands annually',
          'Symbols of sacrifice and remembrance'
        ]
      },
      {
        id: 'monument-001',
        title: 'Canadian D-Day Monument',
        type: 'photo',
        category: 'Aftermath',
        description: 'Monument dedicated to Canadian forces at Juno Beach',
        caption: 'Monuments honor the Canadian contribution to D-Day',
        citation: 'Juno Beach Centre Archives',
        date: 'Modern',
        tags: ['monument', 'memorial', 'Canadian', 'D-Day'],
        historicalContext: 'Several monuments have been erected to commemorate Canadian forces on Juno Beach. These serve as permanent reminders of the sacrifice made by Canadian soldiers.',
        keyFacts: [
          'Multiple monuments across Juno Beach',
          'Dedicated by Canadian government',
          'Visited by thousands of tourists',
          'Important pilgrimage sites for families'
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
