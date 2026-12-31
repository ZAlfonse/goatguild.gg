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
//   because it stopped working; only remove one that turns out to be common knowledge or general advice
//   (a list of boss names, "read up on the bosses", a tease with nothing to act on).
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
const WFR_BD: Source = { label: 'wowforeverraid: Barrow Deeps', url: 'https://wowforeverraid.com/barrow-deeps' };
const WFR_HS: Source = { label: 'wowforeverraid: Hyjal abilities', url: 'https://wowforeverraid.com/news/hyjal-summit-boss-abilities-datamined' };
const OUTPUTLAG_BD: Source = { label: 'Output Lag: the Barrow Deeps door', url: 'https://outputlag.com/news/wow-forevers-barrow-deeps-hides-its-last-three-bosses-behind-a-watchers-reputation-grind-and-onyxia-returns-unchanged/' };

const RAID_ADJ_DEC_10: Source = { label: 'Blizzard: raid adjustments, Dec 10', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-%E2%80%93-december-10/2446356' };
const HOTFIXES_DEC_17: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 17', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/28' };
const HOTFIXES_DEC_18: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 18', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/29' };
const HOTFIXES_DEC_16: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 16', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-16-2026/2403040/27' };
const HOTFIXES_DEC_15: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 15', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040/26' };
const HOTFIXES_DEC_14: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 14', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-14-2026/2403040/25' };
const HOTFIXES_DEC_11: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 11', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-11-2026/2403040/24' };
const RAID_ITEMS_DEC_12: Source = { label: 'Blizzard: raid items update incoming', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823' };
const HOTFIXES_DEC_9: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 9', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-9-2026/2403040' };
const HOTFIXES_DEC_8: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 8', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-8-2026/2403040' };
const HOTFIXES_DEC_7: Source = { label: 'Blizzard: WoW: Forever hotfixes, Dec 7', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-7-2026/2403040' };

const METHOD_BD = (boss: string, slug: string): Source => ({ label: `Method: ${boss} guide`, url: `https://www.method.gg/wow-forever/raids/the-barrow-deeps/${slug}` });
const KAMI_BD_LAST: Source = { label: 'Kami Labs: the last three Barrow Deeps bosses', url: 'https://kami-labs.fr/en/wow-forever/derniers-boss-des-profondeurs-des-saisons-wow-forever/' };

const SEEDED = '2026-12-05';
const RAID_OVERVIEW: Source = { label: 'Blizzard: Forever raid overview', url: 'https://worldofwarcraft.blizzard.com/en-us/news/24303009' };
const RAIDS_LIVE: Source = { label: 'Blizzard: Forever raids go live December 9', url: 'https://worldofwarcraft.blizzard.com/en-us/news/24320506' };

export const tomes: Tome[] = [
  // ---- Leveling ----
  {
    id: 'lvl-starting-zone-blessing',
    shelf: 'leveling',
    title: "Level an alt in the Barrens under Warchief's Blessing",
    text: "When a head went up, Warchief's Blessing and Might of Stormwind also landed on everyone in Durotar, The Barrens, Elwynn Forest, Westfall, and Redridge Mountains. A low alt questing there could carry a 60's world buff through its first zones.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_9],
    dated: '2026-12-09',
    added: '2026-12-10',
    burned: { on: '2026-12-09', why: 'Hotfix: these buffs now apply in the six capitals instead. Blizzard said low characters were coming out permanently overpowered.', source: HOTFIXES_DEC_9 },
  },
  {
    id: 'lvl-taste-of-flame',
    shelf: 'leveling',
    title: 'Bring the party to the Frenzied Black Drake',
    text: "Since Dec 7 the Black Dragonflight Molt for A Taste of Flame drops for every party member, not just one, so a single drake kill covers the group. Its rewards are on Wowhead's lists: Wyrmhide Spaulders for Retribution Paladins and Valconian Sash for all three Warlock specs.",
    standing: 'confirmed',
    sources: [
      HOTFIXES_DEC_7,
      { label: 'Wowhead: Retribution Paladin BiS', url: 'https://www.wowhead.com/forever/guide/classes/paladin/retribution/bis-gear' },
      { label: 'Wowhead: Affliction Warlock BiS', url: 'https://www.wowhead.com/forever/guide/classes/warlock/affliction/bis-gear' },
    ],
    dated: '2026-12-07',
    added: '2026-12-08',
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
    id: 'dng-late-looter',
    shelf: 'dungeons',
    title: 'Swap in the goat who needs the drop after the boss dies',
    text: 'Bind-on-Pickup boss loot, and the Dire Maul Tribute chest, could be looted by someone who joined the group after the kill. A group could clear with whoever was available and bring the right goat in for the loot.',
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_7],
    dated: '2026-12-07',
    added: '2026-12-08',
    burned: { on: '2026-12-07', why: 'Hotfix: Bind-on-Pickup rewards only go to players present for the kill, Tribute chest included.', source: HOTFIXES_DEC_7 },
  },
  {
    id: 'dng-reset-respawns',
    shelf: 'dungeons',
    title: 'Put Rattlegore, Timmy, and Ramstein back on the reset route',
    text: "Until Dec 1 they stayed dead after a dungeon reset, so a reset run came back to an empty room. They now respawn on reset, and so do Immol'thar and Tsu'zee in Dire Maul. Resets are still capped at 5 an hour, so pick the bosses whose loot you want.",
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-01',
    added: '2026-12-06',
  },
  {
    id: 'dng-tribute-death',
    shelf: 'dungeons',
    title: 'Keep the Dire Maul Tribute buffs through a death',
    text: 'The Tribute buffs survived dying, so a wipe or a careless pull after the run cost nothing.',
    standing: 'confirmed',
    sources: [HOTFIXES],
    dated: '2026-12-03',
    added: '2026-12-06',
    burned: { on: '2026-12-03', why: 'Hotfix: Dire Maul Tribute buffs no longer persist through death.', source: HOTFIXES },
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
    id: 'raid-camp-weak-blessing',
    shelf: 'raids',
    title: 'Cancel a weaker Blessing to get the camp buff back',
    text: "Since Dec 18, a camping buff that overlaps a similar class buff stays on at zero instead of vanishing, and comes back when that buff expires or is cancelled. Blizzard says the class buff wins at any rank, so a low-rank Blessing of Wisdom zeroes a Mana Well that was worth more. Right-click the weaker one off and the camp buff returns without rebuilding the camp.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_18],
    dated: '2026-12-18',
    added: '2026-12-19',
  },
  {
    id: 'raid-bonus-lotus',
    shelf: 'raids',
    title: 'Run any high-level herb route for Black Lotus instead of camping spawns',
    text: 'Since Dec 17, every Gromsblood, Golden Sansam, Dreamfoil, Mountain Silversage, Plaguebloom, Icecap, Demonsage, and Marefoil node has a 1-3% chance to hold a bonus Black Lotus, and nodes give about twice the herbs. A flask maker covering a busy circuit of those now turns up Lotus as a side effect, so waiting on the Lotus spawn points is no longer the only way to get it.',
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_17],
    dated: '2026-12-17',
    added: '2026-12-18',
  },
  {
    id: 'raid-power-infusion-self',
    shelf: 'raids',
    title: 'Give Power Infusion to a caster and shield through the window',
    text: "Since Dec 15, Power Infusion always applies to the Priest who casts it as well as the target, and Power Word: Shield benefits from it. Giving it away no longer costs the Priest anything, so it goes on the raid's best caster every time. Spend the window shielding: Soul Warding cuts the shield's mana cost by 60% since the same hotfix.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_15],
    dated: '2026-12-15',
    added: '2026-12-16',
  },
  {
    id: 'raid-frostbolt-rank',
    shelf: 'raids',
    title: "Stack Winter's Chill with whatever Frostbolt rank the mana allows",
    text: "Since Dec 14, a Frostbolt's chance to apply Winter's Chill scales with its cast time against the longest Frostbolt, so five stacks take about as long at any rank. Blizzard's examples: 40% for a 1-second Frostbolt with Improved Frostbolt, 50% for a 1.5-second one without it. Pick the rank for mana and damage, not for stacking speed.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_14],
    dated: '2026-12-14',
    added: '2026-12-15',
  },
  {
    id: 'raid-keep-drops',
    shelf: 'raids',
    title: 'Compare the raid drops you held back before disenchanting them',
    text: "The Dec 14 hotfixes modestly improved most gear from Barrow Deeps, Hyjal Summit, and Onyxia's Lair, as Blizzard said they would on Dec 12. The plan was more useful stats for the first half of each raid, and a few item levels on top for the second half. A piece that lost to dungeon gear last week may win now.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_14, RAID_ITEMS_DEC_12],
    dated: '2026-12-14',
    added: '2026-12-12',
    checked: '2026-12-15',
  },
  {
    id: 'raid-undermine-crates',
    shelf: 'raids',
    title: 'Open Damaged Undermine Supply Crates instead of selling them',
    text: 'Since Dec 11 they give more, weighted toward the herbs raiders use, and can hold Dark Rune and Death Lotus. The squid, eels, Devilsaur Leather, and Huge Emeralds are gone from the pool. Open them before buying herbs for flasks.',
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_11],
    dated: '2026-12-11',
    added: '2026-12-12',
  },
  {
    id: 'raid-de-crafted-essence',
    shelf: 'raids',
    title: 'Disenchant crafted raid gear for Malleable Essence of Nature',
    text: 'Crafted raid items broke down into Malleable Essence of Nature, so a crafter could turn materials into essences without seeing a raid boss.',
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_11],
    dated: '2026-12-11',
    added: '2026-12-12',
    burned: { on: '2026-12-11', why: 'Hotfix: disenchanting crafted raid items no longer yields Malleable Essence of Nature.', source: HOTFIXES_DEC_11 },
  },
  {
    id: 'raid-hunter-pet-hit',
    shelf: 'raids',
    title: 'Count ranged hit twice on a Hunter',
    text: "Since Dec 8, a Hunter's pet takes its hit chance from the Hunter's ranged hit. Before, pets got far more than that on their own. Every point of ranged hit now keeps the pet's attacks landing as well as the Hunter's.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_8],
    dated: '2026-12-08',
    added: '2026-12-09',
  },
  {
    id: 'raid-execute-double-proc',
    shelf: 'raids',
    title: 'Execute with Iceblade Hacker for two procs',
    text: "Execute triggered Iceblade Hacker, Warblade of Caer Darrow, Dreadfrost Saber, and the Defias Enforcer's Garb set bonus twice per swing, and attacks that did no damage could trigger them too. A Warrior holding one got a double proc on every Execute.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_8],
    dated: '2026-12-08',
    added: '2026-12-09',
    burned: { on: '2026-12-08', why: 'Hotfix: these effects no longer trigger from non-damaging attacks or twice from Execute.', source: HOTFIXES_DEC_8 },
  },
  {
    id: 'raid-short-first-week',
    shelf: 'raids',
    title: 'Fit week one into five days, not seven',
    text: "Raids open Wednesday, Dec 9, at 3:00 pm PST, and in North America every raid resets Tuesdays at 7:00 am PST. The first lockout is 5 days and 16 hours, and a Tuesday-evening raid lands on a fresh one. Kills you leave for Tuesday night count toward week two, not week one.",
    standing: 'confirmed',
    sources: [RAIDS_LIVE],
    dated: '2026-12-03',
    added: '2026-12-08',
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
    id: 'bd-ravus-apart',
    shelf: 'barrow-deeps',
    title: 'Tank Ravus and Darlissa at opposite ends and bait the charm with melee',
    text: "Near each other they both attack faster and hit harder, and each one's Passion Nova reaches 30 yards, so the tanks drag them well apart and the ranged stand in the middle. Primal Attraction charms the farthest non-tank, who walks to the boss and dies on arrival; melee on the far side of each boss are the ones it picks, and a stun or slow buys the walker time. Out With a Bang leaves a puddle after 6 seconds, so carry it to the wall. The guides disagree on what breaks the charm: half the player's health, or half the bosses'.",
    standing: 'reported',
    sources: [METHOD_BD('Ravus and Darlissa', 'ravus-and-darlissa'), KAMI_BD_LAST, HOTFIXES_DEC_17],
    dated: '2026-12-17',
    added: '2026-12-31',
  },
  {
    id: 'bd-dellynar-orb',
    shelf: 'barrow-deeps',
    title: "Split two soak groups for Del'lynar Songwood's Arcane Orb",
    text: "The orb flies at the tank, and every player it passes on the way takes a charge off the raid-wide hit, up to three. Anyone it touched takes 500% more from it for 30 seconds, so two groups take turns and the tanks swap after each orb. At 10% he stuns the raid for 12 seconds and leaves, so top everyone up before you push him there.",
    standing: 'reported',
    sources: [METHOD_BD("Del'lynar Songwood", 'dellynar-songwood'), KAMI_BD_LAST],
    dated: '2026-12-17',
    added: '2026-12-31',
  },
  {
    id: 'bd-umbrinoth-after-sonya',
    shelf: 'barrow-deeps',
    title: 'Keep the group in the Seat of the Raven after Sonya Darkhallow dies',
    text: "Two guides put Umbrinoth after her, and one says her body is raised to open the way to him. Blizzard called him an optional fight it won't tune down, without saying where he is. Save consumables and time for one more pull before anyone hearths.",
    standing: 'reported',
    sources: [KAMI_BD_LAST, METHOD_BD('Sonya Darkhallow', 'sonya-darkhallow'), { label: 'Blizzard: additional raid adjustments, Dec 16', url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302' }],
    dated: '2026-12-18',
    added: '2026-12-31',
  },
  {
    id: 'bd-tangleclaw-totems',
    shelf: 'barrow-deeps',
    title: "Kill Elder Tangleclaw's fire and earth totems before they snowball",
    text: "Each totem gets worse the longer it stands: the fire totem's raid-wide Flame Nova grows 20% per cast for up to a minute, and the earth totem adds an Earthen Rumbler every 5 seconds after the first four. Breaking the wind totem resets his stacking attack speed, and his Chain Lightning jumps to up to five players, so nobody stands together. Since Dec 10 all four totems have 20% less health, so the swap costs less than it did on opening night.",
    standing: 'datamined',
    sources: [{ label: 'Umbral Market: Elder Tangleclaw (client build 1.60.1)', url: 'https://umbralmarket.com/forever/guides/barrow-deeps/elder-tangleclaw' }, RAID_ADJ_DEC_10],
    dated: '2026-12-10',
    added: '2026-12-10',
    checked: '2026-12-11',
  },
  {
    id: 'bd-entrances',
    shelf: 'barrow-deeps',
    title: 'Gather for Barrow Deeps where the group already is',
    text: 'It has several entrances, joined up through Mount Hyjal, Winterspring, and Blackmaw Hold. Nobody has to fly to the summit first. Since Dec 17, a ghost who reaches the Winterspring side can ask the Fallen Warden near that entrance for a lift to the Mount Hyjal entrance, so after a wipe, check which door is nearer the bodies before running.',
    standing: 'confirmed',
    sources: [RAID_OVERVIEW, HOTFIXES_DEC_17],
    dated: '2026-12-17',
    added: '2026-12-06',
    checked: '2026-12-18',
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
    id: 'hs-minderel-alaro',
    shelf: 'hyjal-summit',
    title: "Keep every heal off Ala'ro until the raid is in place",
    text: "Since Dec 17, healing Ala'ro starts the Elder Minderel encounter. A stray heal-over-time or a heal on the wrong frame is the pull, so healers keep him off their targets until the raid leader calls it.",
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_17],
    dated: '2026-12-17',
    added: '2026-12-18',
  },
  {
    id: 'hs-council-starsong',
    shelf: 'hyjal-summit',
    title: 'Stop hiding from Lady Starsong on the Council of Thorns',
    text: 'Since Dec 16, her Astral Influence, Starsurge, and Arcane Wrath reach players behind cover, so a line-of-sight plan just takes the damage late. Heal through them instead: Starsurge hits 25% less hard and Mass Insect Swarm takes five players (was ten) to make up for it. Since Dec 17 the council resets if the fight leaves the Emerald Antechamber, so don\'t kite them out of it either.',
    standing: 'confirmed',
    sources: [HOTFIXES_DEC_16, HOTFIXES_DEC_17],
    dated: '2026-12-17',
    added: '2026-12-17',
    checked: '2026-12-18',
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
    text: 'Umbral Mark leaves a black hole wherever it comes off. Singularity is a 2 second cast that opens a gravity well for 15 seconds, and anyone pulled in dies. Starfall marks the ground and fixes its spot when the cast ends, landing half a second later: move once the cast bar finishes, not during it. Since Dec 16, Lunar Mark takes three players, and Lunar and Umbral Expulsion reach 10 yards (was 20), so plan three spread spots, each about half as far apart as before.',
    standing: 'datamined',
    sources: [WFR_HS, RAID_ADJ_DEC_10, HOTFIXES_DEC_11, HOTFIXES_DEC_15, HOTFIXES_DEC_16],
    dated: '2026-12-16',
    added: SEEDED,
    checked: '2026-12-17',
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

  // ---- Onyxia's Lair ----
];
