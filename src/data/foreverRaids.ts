// WoW: Forever raids. Sizes and boss counts are from Blizzard's Dec 3 article; boss names are only
// known once a goat kills one (generated/forever-raids.json, written by scripts/update-site-data.mjs).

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
  // Expected boss names, from datamined achievement criteria (Dec 2026 guides). Not confirmed, and not
  // the kill order. Only used to give standing bosses a shape in the scene; never shown as text.
  roster: string[];
}

const RAIDS: Omit<ForeverRaid, 'bosses'>[] = [
  {
    key: 'barrow-deeps', name: 'Barrow Deeps', size: 10, totalBosses: 8,
    roster: ['Chillhowl', 'Elder Tangleclaw', 'Khalith the Dreadspinner', 'Well of Sorrow', 'Amethrax',
      "Del'lynar Songwood", 'Ravus and Darlissa', 'Sonya Darkhallow'],
  },
  {
    key: 'hyjal-summit', name: 'Hyjal Summit', size: 20, totalBosses: 13,
    roster: ['Bandalar', 'Ancient of Decay', 'Time-Lost Battalion', 'Sylvestris Dusksong', 'Old Gloomlurker',
      'Gharalis the Abyssal', 'Kathris the Haunted', 'Anara Chillwind', 'Elder Minderel', 'Tracker Stillwind',
      'Council of Thorns', 'Nythus the Dreambound', 'The Wild King'],
  },
  { key: 'onyxias-lair', name: "Onyxia's Lair", size: 40, totalBosses: 1, roster: ['Onyxia'] },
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
