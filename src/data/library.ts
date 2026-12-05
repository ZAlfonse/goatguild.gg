// The Dark Library: tips, shortcuts, and preparation for WoW: Forever, gathered from around the web and
// shelved with how much to trust them. Not news: every book has to give the goat who reads it an edge.
// Hand-written; the daily curator adds and re-checks books (see "Standing task: the Dark Library" in
// .github/site-curator.md).
//
// Rules for books:
// - The title is the edge, said as something to do ("Save rested experience for 50 to 60"). The text is the
//   how and the why, in one to three short sentences. A fact with nothing to act on is not a book.
// - Paraphrase, briefly. Never paste a source's text. Every book cites where it came from.
// - `standing` says how solid it is. Upgrade it when Blizzard confirms something.
// - When a trick is patched out, or a claim turns out wrong, the book burns: keep it and set `burned`.
//   It moves to the ashes, where people can still read what used to be possible. Never delete a book.
// - Ids are permanent. Never reuse one.
// - Each shelf shows the newest information first, by `dated`. When a newer source changes a book, update
//   `dated` with it so the book moves back up.

export type ShelfKey = 'leveling' | 'dungeons' | 'raids' | 'barrow-deeps' | 'hyjal-summit' | 'onyxias-lair';

export type Standing = 'confirmed' | 'datamined' | 'reported' | 'rumor';

export interface Source {
  label: string; // short site or post name
  url: string;
}

export interface Tome {
  id: string;
  shelf: ShelfKey;
  title: string; // the edge, as something to do
  text: string; // how and why, one to three short sentences
  standing: Standing;
  sources: Source[];
  dated: string; // YYYY-MM-DD the information came out: the hotfix, post, article, or guide it comes from
  added: string; // YYYY-MM-DD it was shelved here
  checked?: string; // YYYY-MM-DD, last time someone looked at it again
  // Patched out, fixed, or proven wrong. `text` keeps describing what used to work.
  burned?: { on: string; why: string; source?: Source };
}

export const shelves: { key: ShelfKey; name: string; blurb: string; cover: string }[] = [
  { key: 'leveling', name: 'Leveling', blurb: 'Getting to 60 sooner.', cover: '#5a1e24' },
  { key: 'dungeons', name: 'Dungeons', blurb: 'Which runs pay, and when.', cover: '#24402f' },
  { key: 'raids', name: 'All raids', blurb: 'Preparation that holds for every raid.', cover: '#26345c' },
  { key: 'barrow-deeps', name: 'Barrow Deeps', blurb: '10 players, 8 bosses, a door.', cover: '#3a2a4a' },
  { key: 'hyjal-summit', name: 'Hyjal Summit', blurb: '20 players, 13 bosses, several paths.', cover: '#2c4a4a' },
  { key: 'onyxias-lair', name: "Onyxia's Lair", blurb: '40 players, one dragon.', cover: '#6b2a1c' },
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

const SEEDED = '2026-12-05';

export const tomes: Tome[] = [
  // ---- Leveling ----
  {
    id: 'lvl-stamina-dec1',
    shelf: 'leveling',
    title: 'Take the Stamina upgrade',
    text: 'Since December 1, Stamina above 20 gives 15 health a point instead of 10, and food, drink, bandages, and potions restore 25% more. Outdoor enemies hit 20% harder, so the extra health is not optional.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-01',
    added: SEEDED,
  },
  {
    id: 'lvl-level-band',
    shelf: 'leveling',
    title: 'Keep dungeon groups within about 12 levels',
    text: 'If an enemy is trivial to anyone in the party, nobody gets experience for it. One high-level friend costs the whole group its kills.',
    standing: 'confirmed',
    sources: [HOTFIXES, BALD],
    dated: '2026-11-13',
    added: SEEDED,
  },
  {
    id: 'lvl-dungeon-kill-xp',
    shelf: 'leveling',
    title: 'Clear the trash in dungeons',
    text: 'An early November hotfix raised the experience from every dungeon enemy by 50%. Skipping packs now costs more than it did at launch.',
    standing: 'confirmed',
    sources: [HOTFIXES, BALD],
    dated: '2026-11-09',
    added: SEEDED,
  },
  {
    id: 'lvl-rested',
    shelf: 'leveling',
    title: 'Save rested experience for 50 to 60',
    text: 'Inns, capitals, and a Cozy Sleeping Bag build 5% of a level every 8 hours, logged out included, up to a level and a half. It doubles kill experience only. Levels 50 to 60 cost about as much as 30 to 50, so that is where it pays most.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'lvl-cozy-bag',
    shelf: 'leveling',
    title: 'Get the Cozy Sleeping Bag early',
    text: 'A quest chain across both continents rewards it: up to three stacks of Well Rested at 1% kill experience each, kept through death. One guide says it starts around 14 and takes two to three hours.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'lvl-well-fed-tent',
    shelf: 'leveling',
    title: 'Eat before you pull, and pitch a tent',
    text: 'Well Fed from the new cooking recipes adds 5% kill experience for about 15 minutes, until you die. The Leatherworking Camp Tent tops up rested experience by about 5% of a level, once an hour.',
    standing: 'reported',
    sources: [LORE, BALD, LDSHOP],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'lvl-riding',
    shelf: 'leveling',
    title: 'Have 100 gold ready at 40',
    text: 'Apprentice riding opens at 40 for 100 gold with a first mount included. Journeyman is 1,000 gold at 60. Paladins and warlocks get a mount from a class quest. There is no flying, so there is nothing to save for beyond that.',
    standing: 'reported',
    sources: [BALD, LDSHOP, MMONSTER],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'lvl-pet-classes',
    shelf: 'leveling',
    title: 'Let the pet take the hits',
    text: 'Guides rank hunters and warlocks fastest solo, since the pet tanks and there is little downtime. Past that they disagree. One ranks warriors slowest alone; they do fine in pairs.',
    standing: 'rumor',
    sources: [BALD, MMONSTER],
    dated: '2026-11-17',
    added: SEEDED,
  },
  {
    id: 'lvl-no-carries',
    shelf: 'leveling',
    title: 'Get dragged through dungeons by a 60',
    text: 'A high-level friend cleared the dungeon while you collected the kill experience.',
    standing: 'confirmed',
    sources: [HOTFIXES, BALD],
    dated: '2026-11-13',
    added: SEEDED,
    burned: { on: '2026-11-13', why: 'Hotfix: an enemy trivial to anyone in the party gives nobody experience.', source: HOTFIXES },
  },
  {
    id: 'lvl-water-pouch',
    shelf: 'leveling',
    title: 'Farm Water Pouch Bounty',
    text: 'The repeatable quest paid experience on every turn-in.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-16',
    added: SEEDED,
    burned: { on: '2026-11-16', why: 'Hotfix: it no longer grants experience.', source: HOTFIXES },
  },
  {
    id: 'lvl-shatterspear',
    shelf: 'leveling',
    title: 'Grind Shatterspear Trolls',
    text: 'They gave experience on kill, and there were a lot of them.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-10',
    added: SEEDED,
    burned: { on: '2026-11-10', why: 'Hotfix: they no longer grant experience.', source: HOTFIXES },
  },

  // ---- Dungeons ----
  {
    id: 'dng-once-with-quests',
    shelf: 'dungeons',
    title: 'Collect every quest before you zone in',
    text: 'The quests are most of a dungeon\'s reward. Run each one once with all of them. A second run without quests pays less than questing outside.',
    standing: 'reported',
    sources: [BALD, LDSHOP, LORE],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'dng-drowned-city',
    shelf: 'dungeons',
    title: 'Run The Drowned City at 35 to 40, all eight quests',
    text: 'One guide counts about 48,000 experience in its quests. Since November 13 its regular enemies take 2 hours to respawn, so a slow group won\'t get overrun.',
    standing: 'reported',
    sources: [LDSHOP, HOTFIXES],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'dng-ruins-lordaeron',
    shelf: 'dungeons',
    title: 'Horde: run Ruins of Lordaeron around 17 to 19',
    text: 'Testers reported close to two levels from one full run with the quests.',
    standing: 'rumor',
    sources: [LDSHOP],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'dng-krol-dok',
    shelf: 'dungeons',
    title: "Alliance: don't skip Krol'dok Stronghold",
    text: 'Its quests are reportedly worth about 61,500 experience for the Alliance and 37,000 for the Horde.',
    standing: 'rumor',
    sources: [LDSHOP],
    dated: '2026-11-18',
    added: SEEDED,
  },
  {
    id: 'dng-new-ladder',
    shelf: 'dungeons',
    title: 'Run the new dungeons at the right level',
    text: 'Guides put Excavation Site: Wetlands at 24 to 29, City of Dalaran 28 to 33 (it needs an attunement and the Sewer Key), The Drowned City 35 to 40, Krol\'dok Stronghold 40 to 45, Alcaz Prison 48 to 53, Blackmaw Hold 55 to 60, and The Shaper\'s Terrace 58 to 60.',
    standing: 'reported',
    sources: [BALD, MMONSTER],
    dated: '2026-11-17',
    added: SEEDED,
  },
  {
    id: 'dng-blackmaw-purge',
    shelf: 'dungeons',
    title: "Rebuff after Elder Bloodmane's Purge",
    text: 'His Purge in Blackmaw Hold stripped player buffs, so it paid to hold buffs until after it.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-04',
    added: SEEDED,
    burned: { on: '2026-12-04', why: 'Hotfix: Purge no longer removes player buffs.', source: HOTFIXES },
  },
  {
    id: 'dng-ubrs',
    shelf: 'dungeons',
    title: 'Clear Upper Blackrock Spire short-handed',
    text: 'Its enemies had far less health and damage than intended, so a small group could clear it, attunement quests included.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-17',
    added: SEEDED,
    burned: { on: '2026-11-17', why: 'Hotfix: health and damage corrected. It needs a full group again.', source: HOTFIXES },
  },
  {
    id: 'dng-reset-limit',
    shelf: 'dungeons',
    title: 'Reset a dungeon ten times an hour',
    text: 'You could reset and re-enter each dungeon up to 10 times an hour, which made short farming loops quick.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-20',
    added: SEEDED,
    burned: { on: '2026-11-20', why: 'Hotfix: capped at 5 an hour.', source: HOTFIXES },
  },

  // ---- All raids ----
  {
    id: 'raid-reset',
    shelf: 'raids',
    title: 'Plan the raid week from Tuesday morning',
    text: 'All three raids open December 9 at 3:00 pm PST and reset together every Tuesday at 7:00 am PST in the Americas.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: SEEDED,
  },
  {
    id: 'raid-tier-split',
    shelf: 'raids',
    title: 'Run all three raids for tier, and disenchant the rest',
    text: 'No single raid completes a set, and item levels are about the same at 10, 20, and 40 players. Disenchanted Barrow Deeps and Hyjal gear gives Malleable Essence of Nature, which goes into crafted tier.',
    standing: 'reported',
    sources: [MYTHIC_BD, CONQ_BD, TIMESAVER_HS],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'raid-world-buffs',
    shelf: 'raids',
    title: "Don't spend the evening collecting world buffs",
    text: 'They fall off when you enter a raid instance. Guides cite a November 23 hotfix note.',
    standing: 'reported',
    sources: [TIMESAVER_HS, MYTHIC_BD],
    dated: '2026-11-23',
    added: SEEDED,
  },
  {
    id: 'raid-flasks',
    shelf: 'raids',
    title: 'Stock the Hyjal flasks before December 9',
    text: 'Four new flasks give 30 Stamina for two hours, kept through death, plus 2% hit, crit, haste, or less chance to be dodged and parried. The bonus only works in Mount Hyjal, Hyjal Summit, and Barrow Deeps. Each takes a Death Lotus and Alchemy 300.',
    standing: 'reported',
    sources: [ALLTHINGS_HS, MYTHIC_BD],
    dated: '2026-11-08',
    added: SEEDED,
  },

  // ---- Barrow Deeps ----
  {
    id: 'bd-names',
    shelf: 'barrow-deeps',
    title: 'Read up on the eight before the night',
    text: 'The raid\'s Legacy challenge lists Chillhowl (one build calls it Deepscar Matriarch), Elder Tangleclaw, Khalith the Dreadspinner, the Well of Sorrow, Amethrax, Ravus and Darlissa, Del\'lynar Songwood, and Sonya Darkhallow. Not a kill order.',
    standing: 'datamined',
    sources: [MYTHIC_BD, MMOEXP_BD, CONQ_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-sonya',
    shelf: 'barrow-deeps',
    title: 'Expect Sonya Darkhallow last',
    text: 'She is the only boss in the raid with her own kill statistic, which is usually how the final boss is marked.',
    standing: 'datamined',
    sources: [MYTHIC_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-teases',
    shelf: 'barrow-deeps',
    title: 'Prepare for two spiders and a costly buff',
    text: 'Developers teased one fight with a pair of spiders and another built around a damage buff that comes at a cost. Guides disagree on whether the spiders are Ravus and Darlissa or Khalith.',
    standing: 'rumor',
    sources: [MYTHIC_BD, CONQ_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-watchers',
    shelf: 'barrow-deeps',
    title: 'Start Watchers reputation in Winterspring',
    text: 'A new level 60 faction for both sides, with a camp in Winterspring. The quartermaster, Nelanna Keeneye, reportedly sells rings at each standing. The Unsullied Owl Statuette starts the only known quest outside the raid.',
    standing: 'rumor',
    sources: [MYTHIC_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-group',
    shelf: 'barrow-deeps',
    title: 'Settle who sits out before the night',
    text: 'Ten means ten. Guides suggest two tanks, two or three healers, and the rest damage, with as few repeated classes as possible. Bring an enchanter.',
    standing: 'reported',
    sources: [MYTHIC_BD, MMOEXP_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-basics',
    shelf: 'barrow-deeps',
    title: 'Pick the closest of three entrances',
    text: 'Barrow Deeps sits beneath Mount Hyjal, with entrances connected through Mount Hyjal, Winterspring, and Blackmaw Hold.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: SEEDED,
  },
  {
    id: 'bd-brooch',
    shelf: 'barrow-deeps',
    title: 'Plan for five bosses in week one',
    text: 'The last three are said to wait in Vord\'anaar Prison, behind a door that takes the Brooch of the Wardens. It is built from fragments the first five drop, and Watchers reputation is involved. Bring the same ten each week.',
    standing: 'reported',
    sources: [MYTHIC_BD, CONQ_BD, MMOEXP_BD],
    dated: '2026-12-03',
    added: SEEDED,
  },

  // ---- Hyjal Summit ----
  {
    id: 'hs-basics',
    shelf: 'hyjal-summit',
    title: 'Agree on the route before the first pull',
    text: 'Hyjal Summit opens with an ancient guardian, then splits into paths through ruins above and below ground before the last fights. Blizzard\'s own advice is to choose a route and coordinate.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: SEEDED,
  },
  {
    id: 'hs-names',
    shelf: 'hyjal-summit',
    title: 'Read up on the thirteen',
    text: 'From the raid\'s Legacy achievement: Bandalar, Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong, Old Gloomlurker, Gharalis the Abyssal, Kathris the Haunted, Anara Chillwind, Elder Minderel, Tracker Stillwind, Council of Thorns, Nythus the Dreambound, and The Wild King. Not a kill order.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, ALLTHINGS_HS],
    dated: '2026-12-02',
    added: SEEDED,
  },
  {
    id: 'hs-route',
    shelf: 'hyjal-summit',
    title: 'Learn both Hyjal flight points first',
    text: 'From Everlook, walk into Darkwhisper Gorge for Tainted Foothills, then take Summit of Eternity in the north-east. The raid portal itself has not been shown.',
    standing: 'reported',
    sources: [TIMESAVER_HS, MMONSTER],
    dated: '2026-12-02',
    added: SEEDED,
  },
  {
    id: 'hs-wild-king',
    shelf: 'hyjal-summit',
    title: 'Bring fear immunity and big heals for The Wild King',
    text: 'Likely the last boss. His spells include Dreadful Screech, a fear within 30 yards, and Dire Laceration, which halves healing taken for 20 seconds. Wild Form is a 15 second cast.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-anara',
    shelf: 'hyjal-summit',
    title: 'Spread out for Anara Chillwind',
    text: 'Her Lunar and Umbral Marks leave a collapsing star or a black hole where they come off. Singularity is a gravity well that kills anyone inside.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-windows',
    shelf: 'hyjal-summit',
    title: 'Save cooldowns for the frozen and the stunned',
    text: 'Elder Minderel\'s Crystallize freezes him for 10 seconds while he takes 25% more fire damage. Nythus the Dreambound\'s Dreamless Waking stuns him for 10 seconds at double damage taken.',
    standing: 'datamined',
    sources: [WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-fears',
    shelf: 'hyjal-summit',
    title: 'Bring a tremor totem for Kathris',
    text: 'Kathris the Haunted has an Aura of Fear. Anything that breaks or prevents fear will be busy.',
    standing: 'datamined',
    sources: [TIMESAVER_HS, WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-crocolisk',
    shelf: 'hyjal-summit',
    title: 'Watch for the spirit leaving the crocolisk',
    text: 'Blizzard\'s lead encounter designer described a boss whose possessing spirit pops out of an undead crocolisk, switching the fight between two phases. One site matches it to Gharalis the Abyssal, who has Unstable Possession.',
    standing: 'rumor',
    sources: [WFR_HS],
    dated: '2026-10-26',
    added: SEEDED,
  },

  // ---- Onyxia's Lair ----
  {
    id: 'ony-basics',
    shelf: 'onyxias-lair',
    title: 'Build fire resistance before Onyxia',
    text: 'Forty players, three phases, a lot of fire. Blizzard\'s advice is fire resistance and being ready to move.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS],
    dated: '2026-12-03',
    added: SEEDED,
  },
  {
    id: 'ony-amulet',
    shelf: 'onyxias-lair',
    title: 'Start the amulet chain now, with four friends',
    text: 'Every raider needs the Drakefire Amulet in their bags; it does not have to be worn. Both chains end in Upper Blackrock Spire, which needs a full group again. The attunements page has every step.',
    standing: 'confirmed',
    sources: [BLIZZ_RAIDS, HOTFIXES, { label: 'Goat Guild attunements', url: '/attunements#onyxias-lair' }],
    dated: '2026-12-03',
    added: SEEDED,
  },
];
