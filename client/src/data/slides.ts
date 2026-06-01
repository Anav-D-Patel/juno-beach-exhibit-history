// Juno Beach Museum Exhibit - Slide Data
// Each slide contains a primary source, analysis, and historical context

export interface Slide {
  id: number;
  title: string;
  primarySource: {
    type: 'photo' | 'letter' | 'document' | 'poster' | 'map';
    description: string;
    caption: string;
    citation: string;
    photographer?: string;
    date: string;
  };
  analysis: string;
  context: string;
  historicalFacts: string[];
  imageUrl?: string;
  imageAlt: string;
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "The Storm Breaks: Dawn on June 6, 1944",
    primarySource: {
      type: 'photo',
      description: "Landing Craft Assault (LCA) approaching Juno Beach with Canadian soldiers",
      caption: "Soldiers of the 7th Infantry Brigade in their assault landing craft, heading toward Juno Beach at dawn on June 6, 1944",
      citation: "National Archives of Canada, PA-132790",
      photographer: "Dennis Sullivan",
      date: "June 6, 1944"
    },
    analysis: "This photograph captures the moment of commitment—soldiers packed into a landing craft, approaching an unknown shore under heavy fire. The image reveals the raw reality of amphibious warfare: crowded conditions, heavy equipment, and the psychological weight of the mission. The soldiers' expressions and body language convey tension and focus. This is not a heroic moment; it is a moment of profound vulnerability.",
    context: "Operation Overlord, the Allied invasion of Normandy, began at dawn on June 6, 1944. The 3rd Canadian Infantry Division and 2nd Canadian Armoured Brigade were tasked with establishing a bridgehead on Juno Beach, an eight-kilometer stretch of coast. The crossing of the English Channel was rough, with waves reaching two meters high. Many soldiers were seasick before they even reached the beach.",
    historicalFacts: [
      "130,000 men landed on D-Day across all beaches",
      "The 3rd Canadian Infantry Division consisted of approximately 14,000 troops",
      "The Channel crossing took several hours in rough conditions",
      "Soldiers were briefed only after boarding the ships—they had no idea of their destination until the maps were unsealed"
    ],
    imageAlt: "Black and white photograph of Canadian soldiers in a landing craft approaching Juno Beach"
  },
  {
    id: 2,
    title: "The Briefing: 'This Was No Exercise'",
    primarySource: {
      type: 'document',
      description: "War diary entry from the 3rd Canadian Infantry Division, June 5-6, 1944",
      caption: "Officers brief troops on the actual invasion maps after the ships had sailed. The secrecy was maintained until the last moment.",
      citation: "Canadian War Diaries, National Archives of Canada",
      date: "June 5-6, 1944"
    },
    analysis: "The moment when soldiers learned the truth was a turning point—no more exercises, no more drills. The war diary entries from this period reveal a mixture of emotions: determination, fear, and a sense of historical significance. Officers emphasized the importance of the mission and the role of Canadian forces in liberating Europe. The briefing transformed abstract military objectives into personal responsibility.",
    context: "Secrecy was paramount in the planning of Operation Overlord. Soldiers were kept in the dark about their destination until the last possible moment. Once aboard the ships, officers unsealed the maps and revealed the target: Juno Beach in Normandy. The briefing included detailed information about German defenses, objectives, and the expected resistance.",
    historicalFacts: [
      "The invasion was the largest amphibious operation in history",
      "Over 5,000 ships and landing craft participated",
      "The operation was planned for months with meticulous attention to detail",
      "Canadian forces were assigned the central beach—Juno—which was heavily defended"
    ],
    imageAlt: "Document showing military briefing notes and invasion plans"
  },
  {
    id: 3,
    title: "The Atlantic Wall: Hitler's Fortress",
    primarySource: {
      type: 'photo',
      description: "German defensive obstacles on Juno Beach: Belgian gates, hedgehogs, and anti-tank mines",
      caption: "The Atlantic Wall featured multiple layers of defenses designed to prevent any Allied landing. These obstacles were meant to destroy landing craft and trap soldiers on the beach.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 1944"
    },
    analysis: "The Atlantic Wall was Hitler's answer to the threat of invasion. This primary source reveals the scale and sophistication of German defensive engineering. Belgian gates, hedgehogs (steel obstacles), teller mines, and barbed wire created a maze of death. Yet despite the formidable appearance, the Atlantic Wall had critical weaknesses: it was understaffed in some sectors, and the German command was unprepared for the actual invasion. The photograph shows why Canadian soldiers faced such horrific casualties in the first hours.",
    context: "The Atlantic Wall stretched along the coast of occupied France, designed to prevent any Allied landing. German engineers constructed thousands of obstacles: 10-foot-high steel-framed structures called Belgian gates, mine-tipped logs called hedgehogs, and extensive minefields. The wall was meant to be impenetrable. However, German High Command was divided about where the invasion would occur, and Normandy was not their primary concern.",
    historicalFacts: [
      "The Atlantic Wall was constructed between 1942 and 1944",
      "Over 300,000 obstacles were installed along the Normandy coast",
      "The defenses included bunkers, pillboxes, and anti-tank guns",
      "Despite its appearance, the wall was not fully manned or equipped"
    ],
    imageAlt: "Black and white photograph showing German defensive obstacles on the beach"
  },
  {
    id: 4,
    title: "The Royal Winnipeg Rifles: 'Little Black Devils'",
    primarySource: {
      type: 'document',
      description: "War Diary entry of the Royal Winnipeg Rifles, June 6, 1944",
      caption: "The RWR landed at Mike Red and Mike Green sectors at 0749 hours, suffering 128 casualties on D-Day.",
      citation: "Royal Winnipeg Rifles War Diary, Canadian War Museum",
      date: "June 6, 1944"
    },
    analysis: "The Royal Winnipeg Rifles' war diary provides a stark, factual account of their landing and the immediate aftermath. The entry records times, positions, casualties, and objectives with military precision. Yet between the lines is the chaos of battle: soldiers struggling through mines and barbed wire, officers trying to organize confused units, and the constant sound of gunfire. The diary reveals that despite careful planning, the reality of combat was unpredictable and brutal.",
    context: "The Royal Winnipeg Rifles, nicknamed the 'Little Black Devils,' were a veteran unit with a proud history. On D-Day, they were part of the 7th Infantry Brigade tasked with landing on Juno Beach. Their objective was to establish a beachhead and push inland toward the village of Creully. The landing was opposed by German defenders who had fortified the beach and the inland approaches.",
    historicalFacts: [
      "The RWR landed with approximately 650 men",
      "They suffered 128 casualties on June 6, 1944",
      "The regiment advanced about 5 km inland by the end of the day",
      "By the end of the Battle of Normandy, the RWR had suffered over 300 casualties"
    ],
    imageAlt: "Military document showing war diary entries"
  },
  {
    id: 5,
    title: "The Queen's Own Rifles: The Run at Bernières",
    primarySource: {
      type: 'photo',
      description: "Canadian soldiers wading ashore at Bernières-sur-Mer, under heavy fire",
      caption: "Men of the Queen's Own Rifles running across the beach toward German defensive positions at Bernières. The sea wall is visible in the background.",
      citation: "National Archives of Canada, PA-132725",
      photographer: "Frank L. Dubervill",
      date: "June 6, 1944"
    },
    analysis: "This photograph captures one of the most harrowing moments of D-Day: soldiers running across open beach toward entrenched German positions. The image shows the vulnerability of infantry in the face of machine-gun fire. The soldiers are exposed, laden with equipment, and moving toward a heavily defended position. The photograph reveals the courage required to advance under fire—and the terrible cost of doing so. The Queen's Own Rifles suffered significant casualties in this assault.",
    context: "The Queen's Own Rifles landed at Bernières-sur-Mer as part of the 8th Infantry Brigade. Their objective was to capture the town and establish a defensive position. The landing was opposed by German defenders who had fortified the sea wall and the buildings behind it. The soldiers had to run approximately 200 meters across open beach while under machine-gun and mortar fire.",
    historicalFacts: [
      "The Queen's Own Rifles landed with approximately 888 men",
      "They suffered 143 casualties on D-Day",
      "The regiment reached the inland objective by late afternoon",
      "Bernières was one of the first towns liberated by Canadian forces"
    ],
    imageAlt: "Black and white photograph of Canadian soldiers running across Juno Beach"
  },
  {
    id: 6,
    title: "The Regina Rifle Regiment: Holding the 'Elm' Line",
    primarySource: {
      type: 'document',
      description: "Regina Rifle Regiment war diary showing the advance inland and consolidation of positions",
      caption: "The Regina Rifles moved inland from the beach and established defensive positions near the 'Elm' Line, preparing for German counterattacks.",
      citation: "Regina Rifle Regiment War Diary, Canadian War Museum",
      date: "June 6, 1944"
    },
    analysis: "The Regina Rifles' war diary reveals the transition from the chaos of the beach landing to the organized defense of captured territory. By late afternoon, the regiment had established a defensive line and was preparing for German counterattacks. The diary entries show the coordination required to organize thousands of soldiers, establish supply lines, and prepare defenses. The regiment's success in holding the 'Elm' Line was crucial to the success of the entire D-Day operation.",
    context: "The Regina Rifle Regiment landed at Nan Green sector as part of the 7th Infantry Brigade. Their objective was to advance inland and establish a defensive position. By the end of D-Day, the regiment had advanced approximately 5 km inland and established the 'Elm' Line, a defensive position that would hold against German counterattacks.",
    historicalFacts: [
      "The Regina Rifles landed with approximately 520 men",
      "They suffered 110 casualties on D-Day",
      "The regiment advanced to the 'Elm' Line by late afternoon",
      "The 'Elm' Line held against German counterattacks throughout the Battle of Normandy"
    ],
    imageAlt: "Military document showing war diary entries and tactical positions"
  },
  {
    id: 7,
    title: "The North Shore Regiment: Saint-Aubin-sur-Mer",
    primarySource: {
      type: 'photo',
      description: "North Shore Regiment soldiers landing at Saint-Aubin-sur-Mer on Juno Beach",
      caption: "The North Shore Regiment (New Brunswick) landed at Nan Red sector on D-Day as part of the 8th Canadian Infantry Brigade.",
      citation: "National Archives of Canada, Department of National Defence",
      date: "June 6, 1944"
    },
    analysis: "The North Shore Regiment's landing at Saint-Aubin-sur-Mer reveals the regional diversity of Canadian forces. The regiment, based in New Brunswick, brought soldiers from across Atlantic Canada to fight in Normandy. The photograph shows the moment of vulnerability—soldiers emerging from landing craft, exposed to fire, carrying heavy equipment. The regiment's objective was to capture the town and establish a beachhead. The landing was opposed by German defenders, and the regiment suffered significant casualties.",
    context: "The North Shore Regiment was tasked with landing at Saint-Aubin-sur-Mer and capturing the town. The landing was opposed by German defenders who had fortified the town and the surrounding area. The regiment advanced inland and established a defensive position. By the end of D-Day, the regiment had suffered approximately 124 casualties.",
    historicalFacts: [
      "The North Shore Regiment landed with approximately 800 men",
      "They suffered 124 casualties on D-Day",
      "The regiment advanced about 5 km inland by the end of the day",
      "Saint-Aubin-sur-Mer was one of the first towns liberated by Canadian forces"
    ],
    imageAlt: "Black and white photograph of soldiers landing at Saint-Aubin-sur-Mer"
  },
  {
    id: 8,
    title: "Le Régiment de la Chaudière: The French-Canadian Voice",
    primarySource: {
      type: 'document',
      description: "Le Régiment de la Chaudière war diary, June 6, 1944",
      caption: "The Chaudières were the only French-speaking Canadian unit to land on Juno Beach, arriving at 0830 hours as part of the 8th Infantry Brigade.",
      citation: "Le Régiment de la Chaudière War Diary, Canadian War Museum",
      date: "June 6, 1944"
    },
    analysis: "Le Régiment de la Chaudière's participation in D-Day was historically significant: they were the only French-speaking Canadian unit to land on Juno Beach. For these soldiers, the invasion had an additional dimension—they were liberating the ancestral homeland of French Canada. The war diary entries reflect the pride and determination of the regiment. However, the regiment also suffered significant casualties, and many soldiers would not survive the Battle of Normandy.",
    context: "Le Régiment de la Chaudière was based in Quebec and consisted primarily of French-speaking Canadians. The regiment landed at Bernières-sur-Mer as part of the 8th Infantry Brigade. Their objective was to capture the town and establish a beachhead. The landing was opposed by German defenders, and the regiment suffered significant casualties. By the end of D-Day, the regiment had suffered approximately 735 casualties.",
    historicalFacts: [
      "Le Régiment de la Chaudière landed with approximately 735 men",
      "They suffered 106 D-Day casualties",
      "The regiment was forced to remain on the beach for about an hour under German fire",
      "By the end of the Battle of Normandy, the regiment had suffered over 735 casualties"
    ],
    imageAlt: "Military document showing war diary entries"
  },
  {
    id: 9,
    title: "The DD Tanks: Swimming to War",
    primarySource: {
      type: 'photo',
      description: "Duplex Drive (DD) Sherman tank equipped with flotation devices, approaching the beach",
      caption: "DD tanks were equipped with canvas flotation screens that allowed them to 'swim' to the beach. Many sank in the rough seas of D-Day.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 6, 1944"
    },
    analysis: "The DD (Duplex Drive) tank was an innovative but ultimately flawed piece of technology. The concept was revolutionary: a Sherman tank equipped with a canvas flotation screen that would allow it to 'swim' to the beach. However, the rough seas on D-Day rendered many of these tanks useless. The photograph reveals the vulnerability of this technology—the canvas screens were fragile, and the tanks were slow and unstable in the water. Many DD tanks sank, taking their crews with them. The photograph serves as a reminder that not all innovations succeed in combat.",
    context: "The DD tanks were meant to provide immediate armored support to the infantry landing on the beaches. However, the rough seas on D-Day made it impossible for many DD tanks to reach the beach. Of the 176 DD tanks allocated to the Canadian sector, only about 40 made it ashore. The loss of armored support meant that Canadian infantry had to assault heavily defended positions without tank support.",
    historicalFacts: [
      "DD tanks were equipped with a canvas flotation screen",
      "The screen could be raised or lowered hydraulically",
      "Only about 40 of 176 DD tanks reached the Canadian sector",
      "The loss of tank support contributed to higher infantry casualties"
    ],
    imageAlt: "Photograph of a DD tank with flotation screen in water"
  },
  {
    id: 10,
    title: "The RCAF: Eyes in the Sky",
    primarySource: {
      type: 'photo',
      description: "Aerial reconnaissance photograph of Juno Beach taken before D-Day",
      caption: "Royal Canadian Air Force reconnaissance aircraft provided crucial intelligence about German defenses and beach conditions.",
      citation: "National Archives of Canada, RCAF records",
      date: "June 1944"
    },
    analysis: "This aerial reconnaissance photograph reveals the importance of air superiority in the D-Day operation. The RCAF provided crucial intelligence about German defenses, beach conditions, and troop movements. The photograph shows the layout of the beach, the positions of German defenses, and the inland terrain. This intelligence was essential for planning the invasion. The RCAF also provided air cover during the landing, protecting the invasion fleet from German aircraft.",
    context: "The Royal Canadian Air Force played a crucial role in D-Day. RCAF reconnaissance aircraft provided detailed intelligence about German defenses and beach conditions. RCAF fighter squadrons provided air cover for the invasion fleet, protecting it from German aircraft. RCAF bombers targeted German coastal defenses and airfields. The RCAF's contribution to D-Day was essential to the success of the operation.",
    historicalFacts: [
      "RCAF reconnaissance aircraft flew numerous missions before D-Day",
      "RCAF 6 Group bombers targeted coastal batteries at Merville, Franceville, and Houlgate",
      "RCAF fighter squadrons provided air cover for the invasion fleet",
      "The RCAF flew over 1,000 sorties on D-Day"
    ],
    imageAlt: "Aerial black and white photograph of Juno Beach"
  },
  {
    id: 11,
    title: "The Royal Canadian Navy: The Lifeline",
    primarySource: {
      type: 'photo',
      description: "HMCS Prince Henry and other Canadian naval vessels supporting the D-Day operation",
      caption: "The Royal Canadian Navy provided crucial support for the invasion, transporting troops, clearing mines, and providing naval gunfire support.",
      citation: "National Archives of Canada, RCN records",
      date: "June 6, 1944"
    },
    analysis: "The Royal Canadian Navy's role in D-Day was essential but often overlooked. Naval vessels transported troops across the English Channel, cleared mines from the invasion routes, and provided naval gunfire support. The photograph shows HMCS Prince Henry, one of the Canadian naval vessels that participated in the operation. The RCN's contribution to D-Day was crucial to the success of the invasion.",
    context: "The Royal Canadian Navy played a crucial role in D-Day. RCN minesweepers cleared ten lanes through the mined waters of the English Channel. RCN destroyers and other vessels provided naval gunfire support, bombarding German coastal defenses. RCN landing craft transported Canadian troops to the beaches. The RCN's contribution to D-Day was essential to the success of the operation.",
    historicalFacts: [
      "The 31st Canadian Minesweeper Flotilla cleared ten lanes for the invasion fleet",
      "RCN destroyers provided naval gunfire support",
      "RCN landing craft transported Canadian troops to the beaches",
      "The RCN suffered significant casualties on D-Day"
    ],
    imageAlt: "Black and white photograph of Canadian naval vessels"
  },
  {
    id: 12,
    title: "Medical Corps: The First Responders",
    primarySource: {
      type: 'photo',
      description: "Canadian medical personnel treating wounded soldiers on Juno Beach",
      caption: "Medical corps personnel provided immediate care to wounded soldiers on the beach, often under fire.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 6, 1944"
    },
    analysis: "The medical corps played a crucial role in D-Day, providing immediate care to wounded soldiers often under fire. The photograph shows the reality of battlefield medicine: improvised dressing stations, limited supplies, and the constant threat of German fire. Medical personnel worked tirelessly to stabilize wounded soldiers and prepare them for evacuation. The photograph reveals the courage and dedication of the medical corps, who risked their lives to save others.",
    context: "The Canadian medical corps was organized to provide immediate care to wounded soldiers. Field dressing stations were established on the beach and inland. Wounded soldiers were treated and then evacuated to hospital ships offshore. The medical corps suffered significant casualties on D-Day, with many medical personnel killed or wounded while treating soldiers.",
    historicalFacts: [
      "The Canadian medical corps suffered significant casualties on D-Day",
      "Field dressing stations were established on the beach",
      "Wounded soldiers were evacuated to hospital ships offshore",
      "The medical corps treated over 1,000 Canadian casualties on D-Day"
    ],
    imageAlt: "Black and white photograph of medical personnel treating wounded soldiers"
  },
  {
    id: 13,
    title: "Propaganda & Morale: The Home Front Perspective",
    primarySource: {
      type: 'poster',
      description: "Canadian WWII propaganda poster: 'Let's Finish the Job!'",
      caption: "Propaganda posters like this one were used to maintain morale on the home front and encourage support for the war effort.",
      citation: "Library and Archives Canada, War Posters Collection",
      date: "1944"
    },
    analysis: "This propaganda poster reveals how the Canadian government and media portrayed the war effort to the home front. The poster uses patriotic imagery and messaging to encourage support for the war. The poster's design is bold and eye-catching, with bright colors and clear messaging. The poster was part of a broader propaganda campaign to maintain morale and support for the war effort. The contrast between this optimistic home front message and the brutal reality of D-Day is striking.",
    context: "Canadian propaganda posters were used throughout WWII to maintain morale and encourage support for the war effort. Posters encouraged recruitment, promoted war bonds, and celebrated Canadian military achievements. The posters were distributed widely in newspapers, magazines, and public spaces. The propaganda campaign was essential to maintaining public support for the war effort.",
    historicalFacts: [
      "Propaganda posters were a key tool of the Canadian government",
      "Posters encouraged recruitment, war bonds, and public support",
      "Posters were distributed widely in newspapers and public spaces",
      "The propaganda campaign was essential to maintaining public support for the war"
    ],
    imageAlt: "Colorful Canadian WWII propaganda poster"
  },
  {
    id: 14,
    title: "Letters Home: 'Dear Mom and Dad'",
    primarySource: {
      type: 'letter',
      description: "Handwritten letter from a Canadian soldier dated June 4, 1944",
      caption: "Soldiers wrote letters to their families before the invasion, expressing their hopes and fears about the coming operation.",
      citation: "Library and Archives Canada, Canadian War Experience Collection",
      date: "June 4, 1944"
    },
    analysis: "This letter from a Canadian soldier dated June 4, 1944—two days before D-Day—provides a deeply personal perspective on the invasion. The soldier expresses his hopes, fears, and determination. The letter reveals the humanity of the soldiers: they were not just military units, but individuals with families, dreams, and vulnerabilities. Many soldiers who wrote letters like this one would not survive the Battle of Normandy. The letter serves as a poignant reminder of the human cost of war.",
    context: "Soldiers wrote letters to their families before the invasion, knowing that they might not survive. The letters express a range of emotions: determination, fear, hope, and love. Many soldiers wrote letters that were never sent, as they were killed before they had the chance to mail them. The letters provide a deeply personal perspective on D-Day and the experiences of Canadian soldiers.",
    historicalFacts: [
      "Soldiers were allowed to write letters before the invasion",
      "Many letters were never sent, as soldiers were killed before they could mail them",
      "The letters provide a deeply personal perspective on D-Day",
      "Over 45,000 Canadians died in WWII, many of whom wrote letters before their final missions"
    ],
    imageAlt: "Handwritten letter from a Canadian soldier"
  },
  {
    id: 15,
    title: "The German Perspective: The View from the Bunkers",
    primarySource: {
      type: 'photo',
      description: "German 88mm anti-tank gun emplacement on Juno Beach",
      caption: "German defensive positions like this 88mm gun were meant to stop the invasion, but many were silenced by Canadian artillery and infantry assault.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 6, 1944"
    },
    analysis: "This photograph of a German 88mm anti-tank gun reveals the German perspective on D-Day. The gun was positioned to defend against an Allied landing, and it was a formidable weapon. However, the gun was ultimately silenced by Canadian artillery and infantry assault. The photograph reveals the effectiveness of German defensive positions, but also their vulnerability to determined infantry assault. The gun's position on the beach shows the German confidence in the Atlantic Wall—a confidence that was misplaced.",
    context: "German defensive positions on Juno Beach were formidable. 88mm anti-tank guns, machine-gun nests, and artillery positions created a deadly crossfire. However, the German defenses had critical weaknesses: they were understaffed in some sectors, and the German command was unprepared for the actual invasion. Canadian artillery and infantry assault quickly overwhelmed many German positions.",
    historicalFacts: [
      "German defensive positions included 88mm anti-tank guns, machine-gun nests, and artillery",
      "The 88mm gun was one of the most effective anti-tank weapons of WWII",
      "German defenses were understaffed in many sectors",
      "Canadian artillery and infantry assault quickly overwhelmed many German positions"
    ],
    imageAlt: "Black and white photograph of a German 88mm anti-tank gun"
  },
  {
    id: 16,
    title: "The Civilians: Liberation and Fear",
    primarySource: {
      type: 'photo',
      description: "French civilians meeting Canadian soldiers in Bernières-sur-Mer",
      caption: "French civilians emerged from hiding to greet their liberators, expressing a mix of joy, relief, and uncertainty about the future.",
      citation: "National Archives of Canada, PA-132725",
      photographer: "Frank L. Dubervill",
      date: "June 6, 1944"
    },
    analysis: "This photograph captures a pivotal moment: the meeting between Canadian liberators and French civilians. The photograph reveals the complex emotions of liberation—joy, relief, but also uncertainty. The civilians had lived under Nazi occupation for four years, and now they were witnessing the arrival of Allied forces. The photograph shows the humanity of both the soldiers and the civilians, and the shared hope for a better future. However, the photograph also reveals the uncertainty—the civilians did not know if the Allies would succeed, or what the future would hold.",
    context: "French civilians had lived under Nazi occupation for four years. When Canadian forces landed on Juno Beach, the civilians emerged from hiding to greet their liberators. The meeting was emotional and complex—joy at the prospect of liberation, but also fear of the ongoing battle. Many civilians had lost family members to the war, and they did not know if the Allies would succeed in liberating France.",
    historicalFacts: [
      "French civilians had lived under Nazi occupation for four years",
      "Civilians emerged from hiding to greet Canadian forces",
      "Many civilians had lost family members to the war",
      "The liberation of Normandy was the beginning of the liberation of France"
    ],
    imageAlt: "Black and white photograph of French civilians meeting Canadian soldiers"
  },
  {
    id: 17,
    title: "First Nations at War: Forgotten Heroes",
    primarySource: {
      type: 'document',
      description: "Service record of an Indigenous Canadian soldier who participated in D-Day",
      caption: "Indigenous Canadians served with distinction in WWII, but their contributions have often been overlooked in historical accounts.",
      citation: "Library and Archives Canada, Military Service Records",
      date: "1944"
    },
    analysis: "This service record represents the often-overlooked contribution of Indigenous Canadians to WWII. Indigenous soldiers served with distinction in all theaters of the war, including D-Day. However, their contributions have been largely overlooked in historical accounts. The service record reveals the courage and dedication of Indigenous soldiers, who fought for a country that had historically marginalized their communities. The record serves as a reminder of the need to include diverse perspectives in historical narratives.",
    context: "Indigenous Canadians served in all branches of the Canadian military during WWII. Indigenous soldiers participated in D-Day and the subsequent Battle of Normandy. However, their contributions have been largely overlooked in historical accounts. The service records provide evidence of the courage and dedication of Indigenous soldiers, who fought for Canada despite historical injustices.",
    historicalFacts: [
      "Indigenous Canadians served in all branches of the Canadian military during WWII",
      "Indigenous soldiers participated in D-Day and the Battle of Normandy",
      "Their contributions have been largely overlooked in historical accounts",
      "Indigenous soldiers faced discrimination both during and after the war"
    ],
    imageAlt: "Military service record document"
  },
  {
    id: 18,
    title: "The Cost: 381 Fallen on D-Day",
    primarySource: {
      type: 'photo',
      description: "Temporary graves of Canadian soldiers at Juno Beach",
      caption: "Canadian soldiers who were killed on D-Day were buried in temporary graves on the beach, later moved to permanent cemeteries.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 6-7, 1944"
    },
    analysis: "This photograph of temporary graves reveals the human cost of D-Day. Each grave represents a Canadian soldier who died on June 6, 1944. The photograph is stark and sobering—a visual reminder of the sacrifice made by Canadian forces. The graves were temporary; the soldiers were later moved to permanent cemeteries in Normandy. However, the photograph captures the immediate aftermath of the invasion, when the full cost of the operation was becoming clear.",
    context: "Canadian forces suffered significant casualties on D-Day. Of the approximately 14,000 Canadian troops who landed on Juno Beach, 381 were killed on D-Day. Many more were wounded. The casualties were a stark reminder of the cost of the invasion. However, the Canadian forces had successfully established a beachhead and were prepared to continue the fight inland.",
    historicalFacts: [
      "381 Canadian soldiers were killed on D-Day",
      "Approximately 1,074 Canadian soldiers were wounded on D-Day",
      "The casualties were among the highest of any Allied nation on D-Day",
      "By the end of the Battle of Normandy, Canadian forces had suffered over 5,500 casualties"
    ],
    imageAlt: "Black and white photograph of temporary graves on Juno Beach"
  },
  {
    id: 19,
    title: "Moving Inland: The Bridgehead Secured",
    primarySource: {
      type: 'photo',
      description: "1st Hussars tanks moving through a French village inland from Juno Beach",
      caption: "By the end of D-Day, Canadian forces had advanced inland and begun the process of consolidating their positions and preparing for the next phase of the campaign.",
      citation: "National Archives of Canada, War Department photographs",
      date: "June 6, 1944"
    },
    analysis: "This photograph shows Canadian forces moving inland from Juno Beach, a sign that the initial assault had succeeded. The tanks and infantry are advancing through a French village, moving away from the beach and deeper into enemy territory. The photograph reveals the transition from the chaos of the beach landing to the organized advance inland. By the end of D-Day, Canadian forces had advanced approximately 5-10 km inland, further than any other Allied force on that day.",
    context: "By the end of D-Day, Canadian forces had successfully established a beachhead and advanced inland. The 3rd Canadian Infantry Division had advanced further than any other Allied division on D-Day, reaching the outskirts of Caen. However, the advance inland was not without cost—Canadian forces continued to face German resistance, and the Battle of Normandy was far from over.",
    historicalFacts: [
      "Canadian forces advanced further inland than any other Allied force on D-Day",
      "The 3rd Canadian Infantry Division reached the outskirts of Caen",
      "Canadian forces advanced approximately 5-10 km inland by the end of D-Day",
      "The Battle of Normandy would continue for another two months"
    ],
    imageAlt: "Black and white photograph of Canadian tanks moving through a French village"
  },
  {
    id: 20,
    title: "Legacy: Remembering D-Day",
    primarySource: {
      type: 'photo',
      description: "The Juno Beach Centre, a modern memorial to Canadian contributions to D-Day",
      caption: "The Juno Beach Centre, located in Courseulles-sur-Mer, commemorates the Canadian contribution to D-Day and the Battle of Normandy.",
      citation: "Juno Beach Centre, Courseulles-sur-Mer, France",
      date: "Modern"
    },
    analysis: "The Juno Beach Centre represents how Canada remembers D-Day and the sacrifice of Canadian soldiers. The center serves as a museum, memorial, and educational institution. It preserves the memory of the 45,000 Canadians who died in WWII, and the 381 who died on D-Day. The center's exhibits include primary sources, photographs, letters, and artifacts. The center serves as a reminder of the importance of remembering history and honoring those who sacrificed their lives for freedom.",
    context: "The Juno Beach Centre was established to commemorate the Canadian contribution to D-Day and the Battle of Normandy. The center is located in Courseulles-sur-Mer, one of the towns liberated by Canadian forces on D-Day. The center serves as a museum, memorial, and educational institution. It preserves the memory of Canadian soldiers and educates visitors about the Canadian experience in WWII.",
    historicalFacts: [
      "The Juno Beach Centre was established in 2003",
      "The center is located in Courseulles-sur-Mer, France",
      "The center preserves the memory of 45,000 Canadians who died in WWII",
      "The center serves as a museum, memorial, and educational institution"
    ],
    imageAlt: "Modern photograph of the Juno Beach Centre building"
  }
];
