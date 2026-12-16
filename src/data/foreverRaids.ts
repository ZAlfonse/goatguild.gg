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
  // Bosses Blizzard has named, in the order its posts list them (which may not be the order they're met).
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

const RAIDS: Omit<ForeverRaid, 'bosses'>[] = [
  {
    key: 'barrow-deeps', name: 'Barrow Deeps', size: 10, totalBosses: 8,
    roster: ['Chillhowl', 'Elder Tangleclaw', 'Khalith the Dreadspinner', 'Well of Sorrow', 'Amethrax',
      "Del'lynar Songwood", 'Ravus and Darlissa', 'Sonya Darkhallow'],
    named: ['Chillhowl', 'Khalith the Dreadspinner', 'Amethrax', 'Elder Tangleclaw', 'Well of Sorrow',
      "Del'lynar Songwood"],
    // Del'lynar Songwood came out of the Dec 15 hotfixes (a fix for the encounter not ending), with no word
    // on what it is.
    alsoNamedIn: [{
      label: 'Blizzard: WoW: Forever hotfixes, Dec 15',
      short: 'Dec 15 hotfixes',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040',
    }],
  },
  {
    key: 'hyjal-summit', name: 'Hyjal Summit', size: 20, totalBosses: 13,
    roster: ['Bandalar', 'Ancient of Decay', 'Time-Lost Battalion', 'Sylvestris Dusksong', 'Old Gloomlurker',
      'Gharalis the Abyssal', 'Kathris the Haunted', 'Anara Chillwind', 'Elder Minderel', 'Tracker Stillwind',
      'Council of Thorns', 'Nythus the Dreambound', 'The Wild King'],
    named: ['Bandalar', 'Time-Lost Battalion', 'Old Gloomlurker', 'Elder Minderel', 'Ancient of Decay', 'Gharalis',
      'Anara Chillwind', 'The Wild King', 'Vaelorian', 'Sylvestris Dusksong', 'Kathris the Haunted'],
    // Vaelorian and Sylvestris Dusksong came out of the item examples in Blizzard's Dec 12 post, with no
    // word on what they are or where they stand. Kathris the Haunted came out of the Dec 15 hotfixes, which
    // cut the health of its Fragmented Souls.
    alsoNamedIn: [{
      label: 'Blizzard: raid items update, Dec 12',
      short: 'Dec 12 raid items update',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823',
    }, {
      label: 'Blizzard: WoW: Forever hotfixes, Dec 15',
      short: 'Dec 15 hotfixes',
      url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040',
    }],
  },
  { key: 'onyxias-lair', name: "Onyxia's Lair", size: 40, totalBosses: 1, roster: ['Onyxia'], named: ['Onyxia'] },
];

// Blizzard's Dec 16 post: health and damage cut on almost every encounter in both new raids, starting that
// day, except Umbrinoth, kept as an optional challenge. Shown under the raid tabs until the date in `until`.
export const RAID_NOTE = {
  until: '2026-12-29T15:00:00Z', // through lockout 3
  text: "Blizzard cut health and damage on almost every Barrow Deeps and Hyjal Summit encounter from Dec 16. Umbrinoth was left as it is, on purpose.",
  label: 'Dec 16 raid adjustments',
  url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302',
};

interface RaidsFile {
  updatedAt: string;
  raids: Record<string, { name: string; bosses: RaidBoss[] }>;
}

// import.meta.glob returns {} instead of failing the build when the file is missing.
const files = import.meta.glob<RaidsFile>('./generated/forever-raids.json', { eager: true, import: 'default' });
const file = Object.values(files)[0] ?? null;

export const raidsUpdatedAt = file?.updatedAt ?? null;
export const foreverRaids: ForeverRaid[] = RAIDS.map(r => ({ ...r, bosses: file?.raids?.[r.key]?.bosses ?? [] }));
export const bossesDown = foreverRaids.reduce((n, r) => n + Math.min(r.bosses.length, r.totalBosses), 0);
export const bossesTotal = foreverRaids.reduce((n, r) => n + r.totalBosses, 0);
