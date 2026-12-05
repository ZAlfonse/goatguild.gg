// The Dark Library: tips, shortcuts, and preparation for WoW: Forever, gathered from around the web and
// shelved with how much to trust them. Not news: every book has to give the goat who reads it an edge.
// Hand-written; the daily curator adds and re-checks books (see "Standing task: the Dark Library" in
// .github/site-curator.md).
//
// Rules for books:
// - The title is the edge, said as something to do ("Spread out for Anara Chillwind"). The text is the
//   how and the why, in one to three short sentences. A fact with nothing to act on is not a book.
// - The goats are well informed. Nothing they'd find in the game, a tooltip, quest text, the patch notes
//   at a glance, or a common addon (Questie, a leveling guide addon, boss mods). No rested experience, no
//   "do the dungeon quests". Books supplement what they already know.
// - Paraphrase, briefly. Never paste a source's text. Every book cites where it came from.
// - `standing` says how solid it is. Upgrade it when Blizzard confirms something.
// - When a trick is patched out, or a claim turns out wrong, the book burns: keep it and set `burned`.
//   It moves to the ashes, where people can still read what used to be possible. Don't delete a book
//   because it stopped working; only remove one that turns out to be common knowledge.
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
const HOTFIXES: Source = { label: 'Blizzard: WoW: Forever hotfixes', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-4-2026/2403040' };
const XP_POST: Source = { label: 'Blizzard: dungeon XP adjustment', url: 'https://us.forums.blizzard.com/en/wow/t/player-level-dungeon-xp-adjustment-november-14/2416343' };
const WFR_BD: Source = { label: 'wowforeverraid: Barrow Deeps', url: 'https://wowforeverraid.com/barrow-deeps' };
const WFR_HS: Source = { label: 'wowforeverraid: Hyjal abilities', url: 'https://wowforeverraid.com/news/hyjal-summit-boss-abilities-datamined' };
const WFR_TIER: Source = { label: 'wowforeverraid: tier 1 sets', url: 'https://wowforeverraid.com/news/wow-forever-tier-1-sets' };
const CODEX_BD: Source = { label: 'WoW Forever Codex: Barrow Deeps', url: 'https://wowforevercodex.com/raids/barrow-deeps' };
const CODEX_HS: Source = { label: 'WoW Forever Codex: Hyjal Summit', url: 'https://wowforevercodex.com/raids/hyjal-summit' };
const OUTPUTLAG_BD: Source = { label: 'Output Lag: the Barrow Deeps door', url: 'https://outputlag.com/news/wow-forevers-barrow-deeps-hides-its-last-three-bosses-behind-a-watchers-reputation-grind-and-onyxia-returns-unchanged/' };

const SEEDED = '2026-12-05';

export const tomes: Tome[] = [
  // ---- Leveling ----
  {
    id: 'lvl-level-band',
    shelf: 'leveling',
    title: 'Keep dungeon groups within 12 levels of the enemies',
    text: 'A dungeon enemy gives nobody in the party experience if anyone is more than 12 levels above it. One high friend costs the whole group its kills.',
    standing: 'confirmed',
    sources: [XP_POST, HOTFIXES],
    dated: '2026-11-15',
    added: SEEDED,
  },
  {
    id: 'lvl-no-carries',
    shelf: 'leveling',
    title: 'Get dragged through dungeons by a 60',
    text: 'A high-level friend cleared the dungeon while you collected the kill experience.',
    standing: 'confirmed',
    sources: [HOTFIXES],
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
    id: 'raid-tier-split',
    shelf: 'raids',
    title: 'Run all three raids for tier, and disenchant the rest',
    text: 'The tier one set is split across all three raids, and item levels are about the same at 10, 20, and 40 players. Disenchanted Barrow Deeps and Hyjal gear gives Malleable Essence of Nature, which goes into crafted pieces.',
    standing: 'reported',
    sources: [WFR_TIER],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'raid-world-buffs',
    shelf: 'raids',
    title: "Don't spend the evening collecting world buffs",
    text: 'They no longer fall off when you change zones, but they still fall off when you enter a raid instance.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-11-23',
    added: SEEDED,
  },

  // ---- Barrow Deeps ----
  {
    id: 'bd-names',
    shelf: 'barrow-deeps',
    title: 'Read up on the eight before the night',
    text: 'The raid\'s Legacy challenge lists Chillhowl (one datamine calls it Deepscar Matriarch), Elder Tangleclaw, Khalith the Dreadspinner, the Well of Sorrow, Amethrax, Del\'lynar Songwood, Ravus and Darlissa, and Sonya Darkhallow. Not a kill order.',
    standing: 'datamined',
    sources: [WFR_BD, CODEX_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-sonya',
    shelf: 'barrow-deeps',
    title: 'Expect Sonya Darkhallow last',
    text: 'She is the only boss in the raid with her own kill statistic, which is usually how the final boss is marked.',
    standing: 'datamined',
    sources: [WFR_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-teases',
    shelf: 'barrow-deeps',
    title: 'Prepare for two spiders and a costly buff',
    text: 'On the official podcast, lead encounter designer Michael Nuthals teased a fight built around a damage buff that comes at a cost, and a pair of spiders.',
    standing: 'rumor',
    sources: [WFR_BD],
    dated: '2026-12-04',
    added: SEEDED,
  },
  {
    id: 'bd-brooch',
    shelf: 'barrow-deeps',
    title: 'Plan for five bosses in week one',
    text: 'The first five bosses each drop a fragment of the Brooch of the Wardens, which is reforged with Watchers reputation. The last three wait behind a sealed door that only the brooch opens. Its tooltip names Vord\'anaar Prison.',
    standing: 'reported',
    sources: [OUTPUTLAG_BD, WFR_BD],
    dated: '2026-12-01',
    added: SEEDED,
  },

  // ---- Hyjal Summit ----
  {
    id: 'hs-names',
    shelf: 'hyjal-summit',
    title: 'Read up on the thirteen',
    text: 'From the raid challenge Conqueror of the Wilds: Bandalar, Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong, Old Gloomlurker, Gharalis the Abyssal, Kathris the Haunted, Anara Chillwind, Elder Minderel, Tracker Stillwind, Council of Thorns, Nythus the Dreambound, and The Wild King. Not a kill order. Four of them have no spells in the files yet.',
    standing: 'datamined',
    sources: [WFR_HS, CODEX_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-wild-king',
    shelf: 'hyjal-summit',
    title: 'Bring fear immunity and big heals for The Wild King',
    text: 'Dreadful Screech fears everyone within 30 yards, and Dire Laceration halves healing taken for 20 seconds. Wild Form is a 15 second cast that changes the fight.',
    standing: 'datamined',
    sources: [WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },
  {
    id: 'hs-anara',
    shelf: 'hyjal-summit',
    title: 'Spread out for Anara Chillwind',
    text: 'Umbral Mark leaves a black hole wherever it comes off. Singularity is a 2 second cast that opens a gravity well for 15 seconds, and anyone pulled in dies.',
    standing: 'datamined',
    sources: [WFR_HS],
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
    id: 'hs-crocolisk',
    shelf: 'hyjal-summit',
    title: 'Watch for the spirit leaving the crocolisk',
    text: 'Blizzard\'s lead encounter designer described a boss whose possessing spirit pops out of an undead crocolisk. The name fits Gharalis the Abyssal, who has a spell called Unstable Possession. Blizzard hasn\'t said.',
    standing: 'rumor',
    sources: [WFR_HS],
    dated: '2026-11-30',
    added: SEEDED,
  },

  // ---- Onyxia's Lair ----
];
