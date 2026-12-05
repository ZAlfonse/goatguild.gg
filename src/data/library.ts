// The Dark Library: tips, rumors, and early findings about WoW: Forever, gathered from around the web and
// shelved with how much to trust them. Hand-written; the daily curator adds and re-checks entries
// (see "Standing task: the Dark Library" in .github/site-curator.md).
//
// Rules for entries:
// - Paraphrase, briefly. Never paste a source's text. Every entry cites where it came from.
// - `standing` says how solid it is. Upgrade it when Blizzard confirms something; when a claim turns out
//   wrong, keep the entry and set `disproven` (it moves to the back room) instead of deleting it.
// - Ids are permanent. Never reuse one.
// - Each shelf shows the newest information first, by `dated`. When a newer source changes an entry, update
//   `dated` with it so the entry moves back up.

export type ShelfKey = 'leveling' | 'dungeons' | 'raids' | 'barrow-deeps' | 'hyjal-summit' | 'onyxias-lair';

export type Standing = 'confirmed' | 'datamined' | 'reported' | 'rumor';

export interface Source {
  label: string; // short site or post name
  url: string;
}

export interface Tome {
  id: string;
  shelf: ShelfKey;
  title: string;
  text: string; // one to three short sentences, plain facts first
  standing: Standing;
  sources: Source[];
  dated: string; // YYYY-MM-DD the information came out: the hotfix, post, article, or guide it comes from
  added: string; // YYYY-MM-DD it was shelved here
  checked?: string; // YYYY-MM-DD, last time someone looked at it again
  disproven?: string; // what actually happened, once a claim falls through
}

export const shelves: { key: ShelfKey; name: string; blurb: string }[] = [
  { key: 'leveling', name: 'Leveling', blurb: 'The climb to 60, and what makes it shorter.' },
  { key: 'dungeons', name: 'Dungeons', blurb: 'Which ones pay, and what changed in them.' },
  { key: 'raids', name: 'All raids', blurb: 'What holds for every raid.' },
  { key: 'barrow-deeps', name: 'Barrow Deeps', blurb: '10 players, 8 bosses, a door.' },
  { key: 'hyjal-summit', name: 'Hyjal Summit', blurb: '20 players, 13 bosses, several paths.' },
  { key: 'onyxias-lair', name: "Onyxia's Lair", blurb: '40 players, one dragon.' },
];

export const standings: Record<Standing, { label: string; note: string }> = {
  confirmed: { label: 'Confirmed', note: 'Blizzard said so, in a post or patch notes.' },
  datamined: { label: 'Datamined', note: 'Read out of the game files. Real, but unfinished and unordered.' },
  reported: { label: 'Reported', note: 'Several guides agree. Blizzard has not said.' },
  rumor: { label: 'Rumor', note: 'One source, a guess, or sources that disagree.' },
};

// Sources used more than once
const BLIZZ_RAIDS: Source = { label: 'Blizzard: Forever raids go live Dec 9', url: 'https://worldofwarcraft.blizzard.com/en-us/news/24320506' };
const HOTFIXES: Source = { label: 'Blizzard: WoW: Forever hotfixes', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-4-2026/2403040' };
const BALD: Source = { label: 'Bald.gg leveling guide', url: 'https://bald.gg/wow-forever/blog/wow-forever-leveling-guide' };
const LDSHOP: Source = { label: 'LDShop leveling guide', url: 'https://www.ldshop.gg/blog/wow-forever/wow-forever-leveling-guide.html' };
const LORE: Source = { label: 'Lore Forever leveling tips', url: 'https://loreforeverwow.com/guides/wow-forever-leveling-tips' };
const MMONSTER: Source = { label: 'Mmonster leveling guide', url: 'https://mmonster.co/wow-forever/guides/leveling/1-60' };
const MYTHIC_BD: Source = { label: 'Mythic Store: Barrow Deeps', url: 'https://mythic-store.com/blog/barrow-deeps-raid-guide-wow-forever-s-10-player-prison' };
const CONQ_BD: Source = { label: 'ConquestCapped: Barrow Deeps', url: 'https://conquestcapped.com/guides/wow-forever/wow-forever-barrow-deeps-guide/' };
const MMOEXP_BD: Source = { label: 'MMOEXP: Barrow Deeps', url: 'https://www.mmoexp.com/News/wow-forever-barrow-deeps-raid-guide-bosses-watchers-reputation-brooch-of-the-wardens.html' };
const TIMESAVER_HS: Source = { label: 'Timesaver: Hyjal Summit', url: 'https://timesaver.gg/blog/wow-forever-hyjal-summit-raid-guide' };
const WFR_HS: Source = { label: 'wowforeverraid: Hyjal abilities', url: 'https://wowforeverraid.com/news/hyjal-summit-boss-abilities-datamined' };
const ALLTHINGS_HS: Source = { label: 'allthings.how: Hyjal Summit', url: 'https://allthings.how/wow-forever-hyjal-summit/' };

export const tomes: Tome[] = [
  // ---- Leveling ----
  {
    id: 'lvl-dungeon-kill-xp',
    shelf: 'leveling',
    title: 'Dungeon kills pay half again as much',
    text: 'An early November hotfix raised the experience from every enemy killed in a dungeon by 50%. Guides date it to November 8 or 9.',
    standing: 'confirmed',
    sources: [HOTFIXES, BALD],
    dated: '2026-11-09',
    added: '2026-12-05',
  },
  {
    id: 'lvl-no-carries',
    shelf: 'leveling',
    title: 'A level 60 friend is no longer a shortcut',
    text: 'Since November 13, a dungeon enemy gives no experience to anyone in the party if it is trivial to even one of them. Guides put the line at about 12 levels.',
    standing: 'confirmed',
    sources: [HOTFIXES, BALD],
    dated: '2026-11-13',
    added: '2026-12-05',
  },
  {
    id: 'lvl-water-pouch',
    shelf: 'leveling',
    title: 'Water Pouch Bounty is done',
    text: 'The repeatable quest stopped giving experience on November 16. It was good while it lasted.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-16',
    added: '2026-12-05',
  },
  {
    id: 'lvl-stamina-dec1',
    shelf: 'leveling',
    title: 'More health, and things hit harder',
    text: 'December 1: Stamina above 20 gives 15 health a point instead of 10, and food, drinks, bandages, and healing potions restore 25% more. Outdoor enemies deal 20% more damage, and enemies in level 50+ dungeons 10% more.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-01',
    added: '2026-12-05',
  },
  {
    id: 'lvl-rested',
    shelf: 'leveling',
    title: 'Rested experience, the slow way',
    text: 'Resting in an inn, a capital, or on a Cozy Sleeping Bag builds 5% of a level every 8 hours, logged out included, up to a level and a half. It doubles kill experience only, not quests.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'lvl-cozy-bag',
    shelf: 'leveling',
    title: 'Get the Cozy Sleeping Bag',
    text: 'A quest chain across both continents rewards it. It gives up to three stacks of Well Rested, 1% kill experience each, and they survive death. One guide says the chain starts around 14 and takes two to three hours.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'lvl-well-fed-tent',
    shelf: 'leveling',
    title: 'Cooks and leatherworkers level faster',
    text: 'Well Fed from the new cooking recipes adds 5% kill experience for about 15 minutes, until you die. The Leatherworking Camp Tent tops up rested experience by about 5% of a level, once an hour.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'lvl-back-half',
    shelf: 'leveling',
    title: 'Level 30 is not halfway',
    text: 'The experience curve matches Classic: 88% of the way to 60 comes after level 30, and 50 to 60 costs about as much as 30 to 50. Save rested experience for the end.',
    standing: 'reported',
    sources: [BALD, LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'lvl-riding',
    shelf: 'leveling',
    title: 'Riding at 40, and never flying',
    text: 'Apprentice riding opens at 40 for 100 gold with a first mount included. Journeyman riding is 1,000 gold at 60. Paladins and warlocks get a mount from a class quest. There are no flying mounts.',
    standing: 'reported',
    sources: [BALD, LDSHOP, MMONSTER],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'lvl-pet-classes',
    shelf: 'leveling',
    title: 'Pet classes level fastest',
    text: 'Most guides put hunters and warlocks first, since the pet takes the hits. Past that they disagree. One ranks warriors slowest solo. Warriors have heard this before.',
    standing: 'rumor',
    sources: [BALD, MMONSTER],
    dated: '2026-11-17',
    added: '2026-12-05',
  },
  {
    id: 'lvl-time-to-60',
    shelf: 'leveling',
    title: 'How long the climb takes',
    text: 'Guides estimate 100 to 150 hours played. The fastest group reportedly reached 60 in about 52.',
    standing: 'rumor',
    sources: [LDSHOP, MMONSTER],
    dated: '2026-11-18',
    added: '2026-12-05',
  },

  // ---- Dungeons ----
  {
    id: 'dng-once-with-quests',
    shelf: 'dungeons',
    title: 'Run each dungeon once, with every quest',
    text: 'The quests are most of the reward. Collect them all before going in. A second run without them pays less than questing outside.',
    standing: 'reported',
    sources: [BALD, LDSHOP, LORE],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'dng-reset-limit',
    shelf: 'dungeons',
    title: 'Five dungeon resets an hour',
    text: 'Since November 20 you can reset and enter each dungeon at most 5 times an hour, down from 10.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-20',
    added: '2026-12-05',
  },
  {
    id: 'dng-new-ladder',
    shelf: 'dungeons',
    title: 'Where the new dungeons sit',
    text: 'Guides put Excavation Site: Wetlands at about 24 to 29, City of Dalaran 28 to 33 (it needs an attunement and the Sewer Key), The Drowned City 35 to 40, Krol\'dok Stronghold 40 to 45, Alcaz Prison 48 to 53, Blackmaw Hold 55 to 60, and The Shaper\'s Terrace 58 to 60.',
    standing: 'reported',
    sources: [BALD, MMONSTER],
    dated: '2026-11-17',
    added: '2026-12-05',
  },
  {
    id: 'dng-drowned-city',
    shelf: 'dungeons',
    title: 'The Drowned City quests are worth the trip',
    text: 'One guide counts about 48,000 experience across eight quests. Since November 13 its regular enemies take 2 hours to respawn instead of 1.',
    standing: 'reported',
    sources: [LDSHOP, HOTFIXES],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'dng-ruins-lordaeron',
    shelf: 'dungeons',
    title: 'Ruins of Lordaeron, for the Horde',
    text: 'Run it around 17 to 19. Testers reported close to two levels from a full run with quests.',
    standing: 'rumor',
    sources: [LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'dng-krol-dok',
    shelf: 'dungeons',
    title: "Krol'dok Stronghold favors the Alliance",
    text: 'Its quests are reportedly worth about 61,500 experience for the Alliance and 37,000 for the Horde.',
    standing: 'rumor',
    sources: [LDSHOP],
    dated: '2026-11-18',
    added: '2026-12-05',
  },
  {
    id: 'dng-ubrs',
    shelf: 'dungeons',
    title: 'Upper Blackrock Spire needs a full group again',
    text: 'Its enemies were much weaker than intended until a November 17 fix. Both Onyxia attunement chains end there, so plan for five.',
    standing: 'confirmed',
    sources: [HOTFIXES, BLIZZ_RAIDS],
    dated: '2026-11-17',
    added: '2026-12-05',
  },
  {
    id: 'dng-blackmaw-purge',
    shelf: 'dungeons',
    title: 'Elder Bloodmane keeps his hands off your buffs',
    text: 'As of December 4, his Purge in Blackmaw Hold no longer removes player buffs.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-04',
    added: '2026-12-05',
  },

  // ---- All raids ----
  {
    id: 'raid-reset',
    shelf: 'raids',
    title: 'One reset for every raid',
    text: 'All three raids open December 9 at 3:00 pm PST and reset together every Tuesday at 7:00 am PST in the Americas.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
  {
    id: 'raid-tier-split',
    shelf: 'raids',
    title: 'Tier 1 is spread across all three',
    text: 'No single raid completes a set, and item levels are about the same whether the raid is 10, 20, or 40 players. Disenchanted Barrow Deeps and Hyjal gear gives Malleable Essence of Nature, used in crafted tier.',
    standing: 'reported',
    sources: [MYTHIC_BD, CONQ_BD, TIMESAVER_HS],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'raid-world-buffs',
    shelf: 'raids',
    title: 'World buffs stay at the door',
    text: 'They fall off when you enter a raid instance. Guides cite a November 23 hotfix note.',
    standing: 'reported',
    sources: [TIMESAVER_HS, MYTHIC_BD],
    dated: '2026-11-23',
    added: '2026-12-05',
  },
  {
    id: 'raid-flasks',
    shelf: 'raids',
    title: 'Four new flasks, for Hyjal only',
    text: 'Each gives 30 Stamina for two hours, kept through death, plus 2% hit, crit, haste, or less chance to be dodged and parried. The bonus only works in Mount Hyjal, Hyjal Summit, and Barrow Deeps. Each takes a Death Lotus and Alchemy 300.',
    standing: 'reported',
    sources: [ALLTHINGS_HS, MYTHIC_BD],
    dated: '2026-11-08',
    added: '2026-12-05',
  },

  // ---- Barrow Deeps ----
  {
    id: 'bd-basics',
    shelf: 'barrow-deeps',
    title: 'A prison under the mountain',
    text: 'Ten players, eight bosses, beneath Mount Hyjal. Its wardens built it to hold whatever is below. The entrances connect through Mount Hyjal, Winterspring, and Blackmaw Hold.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
  {
    id: 'bd-names',
    shelf: 'barrow-deeps',
    title: 'Eight names in the files',
    text: 'The Legacy challenge for the raid lists Chillhowl, Elder Tangleclaw, Khalith the Dreadspinner, the Well of Sorrow, Amethrax, Ravus and Darlissa, Del\'lynar Songwood, and Sonya Darkhallow. That is not a kill order.',
    standing: 'datamined',
    sources: [MYTHIC_BD, MMOEXP_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'bd-first-name',
    shelf: 'barrow-deeps',
    title: 'Chillhowl, or Deepscar Matriarch',
    text: 'The first name on the list differs by client build. Two guides say Chillhowl, one says Deepscar Matriarch, and they disagree on which came first.',
    standing: 'rumor',
    sources: [MYTHIC_BD, CONQ_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'bd-sonya',
    shelf: 'barrow-deeps',
    title: 'Sonya Darkhallow is probably last',
    text: 'She is the only boss in the raid with her own kill statistic, which is usually how the final boss is marked.',
    standing: 'datamined',
    sources: [MYTHIC_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'bd-brooch',
    shelf: 'barrow-deeps',
    title: 'Five bosses, then a door',
    text: 'The last three bosses are said to wait in Vord\'anaar Prison, behind a door that takes the Brooch of the Wardens. It is built from fragments the first five drop, and reputation with the Watchers is involved somewhere. Expect five of eight in week one.',
    standing: 'reported',
    sources: [MYTHIC_BD, CONQ_BD, MMOEXP_BD],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
  {
    id: 'bd-teases',
    shelf: 'barrow-deeps',
    title: 'Two spiders, and a buff with a price',
    text: 'Developers have teased one fight with a pair of spiders and another built around a damage buff that comes at a cost. Guides disagree on whether the spiders are Ravus and Darlissa or Khalith.',
    standing: 'rumor',
    sources: [MYTHIC_BD, CONQ_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'bd-watchers',
    shelf: 'barrow-deeps',
    title: 'The Watchers keep a camp in Winterspring',
    text: 'A new level 60 faction for both sides. The quartermaster, Nelanna Keeneye, reportedly sells rings at each standing, one worn at a time. Most of the reputation is expected to come from the raid.',
    standing: 'rumor',
    sources: [MYTHIC_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },
  {
    id: 'bd-group',
    shelf: 'barrow-deeps',
    title: 'Ten means ten',
    text: 'Guides suggest two tanks, two or three healers, and the rest damage, with as few repeated classes as possible. Nobody else gets in, so settle who sits out before the night. An enchanter helps.',
    standing: 'reported',
    sources: [MYTHIC_BD, MMOEXP_BD],
    dated: '2026-12-04',
    added: '2026-12-05',
  },

  // ---- Hyjal Summit ----
  {
    id: 'hs-basics',
    shelf: 'hyjal-summit',
    title: 'Pick a path up the mountain',
    text: 'Twenty players, thirteen bosses, at the summit near Nordrassil. It opens with an ancient guardian, then splits into routes through ruins above and below ground before the last fights. Blizzard\'s advice: choose your route and coordinate.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
  {
    id: 'hs-names',
    shelf: 'hyjal-summit',
    title: 'Thirteen names in the files',
    text: 'From the raid\'s Legacy achievement: Bandalar, Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong, Old Gloomlurker, Gharalis the Abyssal, Kathris the Haunted, Anara Chillwind, Elder Minderel, Tracker Stillwind, Council of Thorns, Nythus the Dreambound, and The Wild King. Not a kill order.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, ALLTHINGS_HS],
    dated: '2026-12-02',
    added: '2026-12-05',
  },
  {
    id: 'hs-wild-king',
    shelf: 'hyjal-summit',
    title: 'The Wild King changes shape',
    text: 'The only Hyjal boss with a kill statistic, so likely last. His spells include Wild Form, a 15 second cast, Dreadful Screech, a fear within 30 yards, and Dire Laceration, which halves healing taken for 20 seconds.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: '2026-12-05',
  },
  {
    id: 'hs-anara',
    shelf: 'hyjal-summit',
    title: 'Spread out for Anara Chillwind',
    text: 'Her Lunar and Umbral Marks leave a collapsing star or a black hole where they come off. Singularity is a gravity well that kills anyone inside.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: '2026-12-05',
  },
  {
    id: 'hs-windows',
    shelf: 'hyjal-summit',
    title: 'Bosses that open up',
    text: 'Elder Minderel\'s Crystallize freezes him for 10 seconds and he takes 25% more fire damage. Nythus the Dreambound\'s Dreamless Waking stuns him for 10 seconds at double damage taken. Save cooldowns accordingly, once the numbers are real.',
    standing: 'datamined',
    sources: [WFR_HS],
    dated: '2026-11-30',
    added: '2026-12-05',
  },
  {
    id: 'hs-fears',
    shelf: 'hyjal-summit',
    title: 'Bring fear answers',
    text: 'Kathris the Haunted has an Aura of Fear, and The Wild King has his Screech. Tremor totems and fear immunities will have work.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: '2026-12-05',
  },
  {
    id: 'hs-crocolisk',
    shelf: 'hyjal-summit',
    title: 'An undead crocolisk, and the thing riding it',
    text: 'Blizzard\'s lead encounter designer described a boss whose possessing spirit pops out of an undead crocolisk, swapping the fight between two phases. One site matches it to Gharalis the Abyssal, who has a spell called Unstable Possession.',
    standing: 'rumor',
    sources: [WFR_HS],
    dated: '2026-10-26',
    added: '2026-12-05',
  },
  {
    id: 'hs-route',
    shelf: 'hyjal-summit',
    title: 'Learn the flight points first',
    text: 'From Everlook, walk into Darkwhisper Gorge for the Tainted Foothills flight point, then take the Summit of Eternity one in the north-east. The exact raid portal has not been shown.',
    standing: 'reported',
    sources: [TIMESAVER_HS, MMONSTER],
    dated: '2026-12-02',
    added: '2026-12-05',
  },

  // ---- Onyxia's Lair ----
  {
    id: 'ony-basics',
    shelf: 'onyxias-lair',
    title: 'Forty players, three phases, a lot of fire',
    text: 'Onyxia, Nefarian\'s younger sister, in Dustwallow Marsh. Blizzard suggests building fire resistance and being ready to move.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
  {
    id: 'ony-amulet',
    shelf: 'onyxias-lair',
    title: 'The amulet only has to be in your bags',
    text: 'Every raider needs the Drakefire Amulet to enter, but it does not have to be worn. The chains are long and faction-specific: start early and bring friends for the elite quests. The attunements page has both, step by step.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS, { label: 'Goat Guild attunements', url: '/attunements#onyxias-lair' }],
    dated: '2026-12-03',
    added: '2026-12-05',
  },
];
