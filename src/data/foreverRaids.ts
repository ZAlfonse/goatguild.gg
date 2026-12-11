// WoW: Forever raids. Sizes and boss counts are from Blizzard's Dec 3 article. Boss names come from
// Blizzard's posts (`named`) or from a goat's kill (generated/forever-raids.json, written by
// scripts/update-site-data.mjs).

export const RAIDS_OPEN = '2026-12-09T23:00:00Z'; // Dec 9, 3:00 pm PST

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
  // Bosses Blizzard has named, in the order Blizzard listed them. The scene and the boss list put them
  // in these slots; the rest stay placeholders until a kill or a post names them.
  named: string[];
  // Expected boss names, from datamined achievement criteria (Dec 2026 guides). Not confirmed, and not
  // the kill order. Only gives standing bosses a shape in raids Blizzard hasn't named yet; never shown as text.
  roster: string[];
}

// Blizzard's "WoW Forever Raid Adjustments - December 10" post: the first post to name bosses.
export const NAMED_SOURCE = {
  label: 'Raid adjustments, Dec 10',
  url: 'https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-%E2%80%93-december-10/2446356',
  date: '2026-12-10',
};

const RAIDS: Omit<ForeverRaid, 'bosses'>[] = [
  {
    key: 'barrow-deeps', name: 'Barrow Deeps', size: 10, totalBosses: 8,
    named: ['Chillhowl', 'Khalith the Dreadspinner', 'Amethrax', 'Elder Tangleclaw', 'Well of Sorrow'],
    roster: ['Chillhowl', 'Elder Tangleclaw', 'Khalith the Dreadspinner', 'Well of Sorrow', 'Amethrax',
      "Del'lynar Songwood", 'Ravus and Darlissa', 'Sonya Darkhallow'],
  },
  {
    key: 'hyjal-summit', name: 'Hyjal Summit', size: 20, totalBosses: 13, named: [],
    roster: ['Bandalar', 'Ancient of Decay', 'Time-Lost Battalion', 'Sylvestris Dusksong', 'Old Gloomlurker',
      'Gharalis the Abyssal', 'Kathris the Haunted', 'Anara Chillwind', 'Elder Minderel', 'Tracker Stillwind',
      'Council of Thorns', 'Nythus the Dreambound', 'The Wild King'],
  },
  { key: 'onyxias-lair', name: "Onyxia's Lair", size: 40, totalBosses: 1, named: ['Onyxia'], roster: ['Onyxia'] },
];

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

// One slot per boss, in the order the scene draws them: Blizzard's named bosses first, in the order it
// listed them, then the unnamed ones. A kill goes to its boss's slot; a kill nobody has named yet takes
// the next placeholder, in first-kill order.
export interface BossSlot {
  name: string | null; // null: not named yet
  kill: RaidBoss | null;
}
const norm = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, '').trim();
export const sameName = (a: string, b: string) => {
  const x = norm(a);
  const y = norm(b);
  return x === y || x.startsWith(y + ' ') || y.startsWith(x + ' ');
};
export function bossSlots(raid: ForeverRaid): BossSlot[] {
  const slots: BossSlot[] = raid.named.map(name => ({ name, kill: raid.bosses.find(b => sameName(b.name, name)) ?? null }));
  const unnamed = raid.bosses.filter(b => !raid.named.some(n => sameName(b.name, n)));
  for (let i = slots.length; i < raid.totalBosses; i++) {
    const kill = unnamed.shift() ?? null;
    slots.push({ name: kill?.name ?? null, kill });
  }
  return slots;
}
