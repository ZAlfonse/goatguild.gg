// WoW: Forever raids. Sizes and boss counts are from Blizzard's Dec 3 article. Boss names come from
// Blizzard's Dec 10 raid adjustments (`named`) and from kills (generated/forever-raids.json, written by
// scripts/update-site-data.mjs).

export const RAIDS_OPEN = '2026-12-09T23:00:00Z'; // Dec 9, 3:00 pm PST

// Lockouts reset Tuesdays at 7:00 am Pacific (Blizzard, Dec 3). Lockout 1 is the short first week, from the
// opening to Dec 15; each Tuesday 7:00 am PST after that starts the next.
export const FIRST_RESET = Date.parse('2026-12-15T15:00:00Z');
const WEEK = 7 * 86400000;
export const lockoutOf = (ms: number) => (ms < FIRST_RESET ? 1 : 2 + Math.floor((ms - FIRST_RESET) / WEEK));
export const lockoutStart = (k: number) => (k === 1 ? Date.parse(RAIDS_OPEN) : FIRST_RESET + (k - 2) * WEEK);
export const lockoutEnd = (k: number) => FIRST_RESET + (k - 1) * WEEK;

export interface RaidKiller {
  name: string;
  kills: number;
  last: string; // ISO, their latest kill
}
export interface RaidBoss {
  name: string;
  id: number | null;
  firstKill: string; // ISO, the guild's first
  killers: RaidKiller[];
  // Entered by hand (MANUAL_KILLS): the day is known, the time and the goats aren't.
  manual?: boolean;
}
export interface ForeverRaid {
  key: 'barrow-deeps' | 'hyjal-summit' | 'onyxias-lair';
  name: string;
  size: number;
  totalBosses: number;
  bosses: RaidBoss[]; // killed only, in first-kill order
  // Expected boss names, from datamined achievement criteria (Dec 2026 guides). Not confirmed, and not
  // the kill order. Kept for reference only; the scene draws from `named`.
  roster: string[];
  // Bosses Blizzard has named, in the order its posts list them (likely, not certainly, the order they're met).
  // These get a label in the scene, and their own shape once something says what they are; everything
  // else stays a placeholder.
  named: string[];
  // Later posts that named more of this raid's bosses, appended to `named` in that order.
  alsoNamedIn?: { label: string; url: string; short: string }[];
}

// Blizzard's raid adjustments, Dec 10: the first post to name the bosses.
export const NAMED_SOURCE = {
  label: 'Blizzard: raid adjustments, Dec 10',
  url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-%E2%80%93-december-10/2446356',
};

// Blizzard's Dec 16 hotfixes: the first post to list every encounter in both raids.
const DEC_16 = {
  label: 'Blizzard: WoW: Forever hotfixes, Dec 16',
  short: 'Dec 16 hotfixes',
  url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-16-2026/2403040/27',
};

const RAIDS: Omit<ForeverRaid, 'bosses'>[] = [
  {
    key: 'barrow-deeps', name: 'Barrow Deeps', size: 10, totalBosses: 8,
    roster: ['Chillhowl', 'Elder Tangleclaw', 'Khalith the Dreadspinner', 'Well of Sorrow', 'Amethrax',
      "Del'lynar Songwood", 'Ravus and Darlissa', 'Sonya Darkhallow'],
    // All eight, in the order Blizzard's Dec 16 hotfixes list them. The Dec 10 and Dec 15 posts list the ones
    // they mention in the same order, so it's likely the way in, though no post says so.
    named: ['Chillhowl', 'Khalith the Dreadspinner', 'Amethrax', 'Elder Tangleclaw', 'Well of Sorrow',
      'Ravus and Darlissa', "Del'lynar Songwood", 'Sonya Darkhallow'],
    // Del'lynar Songwood came out of the Dec 15 hotfixes (a fix for the encounter not ending). The Dec 16
    // hotfixes list every encounter, adding Ravus and Darlissa and Sonya Darkhallow, with their abilities.
    alsoNamedIn: [{
      label: 'Blizzard: WoW: Forever hotfixes, Dec 15',
      short: 'Dec 15 hotfixes',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040/26',
    }, DEC_16],
  },
  {
    key: 'hyjal-summit', name: 'Hyjal Summit', size: 20, totalBosses: 13,
    roster: ['Bandalar', 'Ancient of Decay', 'Time-Lost Battalion', 'Sylvestris Dusksong', 'Old Gloomlurker',
      'Gharalis the Abyssal', 'Kathris the Haunted', 'Anara Chillwind', 'Elder Minderel', 'Tracker Stillwind',
      'Council of Thorns', 'Nythus the Dreambound', 'The Wild King'],
    // All thirteen, in the order Blizzard's Dec 16 hotfixes list them. Vaelorian, named in the Dec 12 item
    // examples, turns out to be one of the Time-Lost Battalion (with Basaltus and Astraea), not a boss of his own.
    named: ['Bandalar', 'Time-Lost Battalion', 'Old Gloomlurker', 'Kathris the Haunted', 'Elder Minderel',
      'Council of Thorns', 'Ancient of Decay', 'Sylvestris Dusksong', 'Gharalis', 'Anara Chillwind',
      'Tracker Stillwind', 'Nythus', 'The Wild King'],
    // Sylvestris Dusksong came out of the item examples in Blizzard's Dec 12 post, Kathris the Haunted out of the
    // Dec 15 hotfixes. The Dec 16 hotfixes list every encounter, adding Council of Thorns, Tracker Stillwind,
    // and Nythus.
    alsoNamedIn: [{
      label: 'Blizzard: raid items update, Dec 12',
      short: 'Dec 12 raid items update',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823',
    }, {
      label: 'Blizzard: WoW: Forever hotfixes, Dec 15',
      short: 'Dec 15 hotfixes',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040/26',
    }, DEC_16],
  },
  { key: 'onyxias-lair', name: "Onyxia's Lair", size: 40, totalBosses: 1, roster: ['Onyxia'], named: ['Onyxia'] },
];

// Blizzard's Dec 16 post mentions a "recently discovered" Umbrinoth, an optional challenge it won't tune down,
// without saying which raid he is in. The scene keeps him in the dark of the gate's arch until it does.
export const OPTIONAL_BOSS = {
  name: 'Umbrinoth',
  label: 'Blizzard: additional raid adjustments, Dec 16',
  short: 'Dec 16 raid adjustments',
  url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302',
};

interface RaidsFile {
  updatedAt: string;
  raids: Record<string, { name: string; bosses: RaidBoss[] }>;
}

// import.meta.glob returns {} instead of failing the build when the file is missing.
const files = import.meta.glob<RaidsFile>('./generated/forever-raids.json', { eager: true, import: 'default' });
const file = Object.values(files)[0] ?? null;

// Kills Blizzard's API doesn't report. As of Dec 19, 2026 Forever records Onyxia in the boss-kill statistics
// but nothing from Barrow Deeps (no statistic, achievement, or encounter, for any goat at the cap), so those
// kills are entered here from what the guild reports. A synced kill of the same boss replaces the entry.
// The first synced Barrow Deeps kill arrived Dec 30: Sonya Darkhallow, Clo Vis only. None of these five yet.
// firstKill is noon Pacific on the day, so it lands on the right Pacific date; the time isn't shown.
const MANUAL_KILLS: Partial<Record<ForeverRaid['key'], { name: string; day: string }[]>> = {
  'barrow-deeps': [
    // Reported by the guild Dec 19 as "last Thursday". In Blizzard's Dec 16 order, not the kill order.
    { name: 'Chillhowl', day: '2026-12-17' },
    { name: 'Khalith the Dreadspinner', day: '2026-12-17' },
    { name: 'Amethrax', day: '2026-12-17' },
    { name: 'Elder Tangleclaw', day: '2026-12-17' },
    { name: 'Well of Sorrow', day: '2026-12-17' },
  ],
};
const noonPT = (day: string) => `${day}T20:00:00.000Z`;

// Characters renamed since their kills were synced: old name -> new. The sync keys killers by name, so a
// renamed goat shows up twice. Obzedatt Azz left the roster on Dec 29 as Obzedatt Cake joined it, same class,
// both at 60, with the same two Onyxia kills to the second.
const RENAMED: Record<string, string> = { 'Obzedatt Azz': 'Obzedatt Cake' };
const mergeRenamed = (b: RaidBoss): RaidBoss => {
  const killers: RaidKiller[] = [];
  for (const k of b.killers) {
    const name = RENAMED[k.name] ?? k.name;
    const had = killers.find(x => x.name === name);
    if (!had) killers.push({ ...k, name });
    else if (k.last > had.last) Object.assign(had, { kills: Math.max(had.kills, k.kills), last: k.last });
    else had.kills = Math.max(had.kills, k.kills);
  }
  return { ...b, killers };
};

const bossesFor = (key: ForeverRaid['key']): RaidBoss[] => {
  const synced = (file?.raids?.[key]?.bosses ?? []).map(mergeRenamed);
  const manual = (MANUAL_KILLS[key] ?? [])
    .filter(m => !synced.some(b => b.name === m.name))
    .map(m => ({ name: m.name, id: null, firstKill: noonPT(m.day), killers: [], manual: true }));
  // First-kill order; a stable sort keeps the hand-entered ones in the order listed.
  return [...synced, ...manual].sort((a, b) => Date.parse(a.firstKill) - Date.parse(b.firstKill));
};

export const raidsUpdatedAt = file?.updatedAt ?? null;
export const foreverRaids: ForeverRaid[] = RAIDS.map(r => ({ ...r, bosses: bossesFor(r.key) }));
export const hasManualKills = foreverRaids.some(r => r.bosses.some(b => b.manual));
export const bossesDown = foreverRaids.reduce((n, r) => n + Math.min(r.bosses.length, r.totalBosses), 0);
export const bossesTotal = foreverRaids.reduce((n, r) => n + r.totalBosses, 0);
