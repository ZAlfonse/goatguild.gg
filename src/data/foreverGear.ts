// WoW: Forever gear for goats at the level cap, written by scripts/update-site-data.mjs from the
// Blizzard equipment API, with item levels and icons from Wowhead. Missing until the first sync with
// someone at the cap, in which case `foreverGear` is null.

export interface GearItem {
  slot: string; // HEAD, NECK, ..., MAIN_HAND, OFF_HAND, RANGED, TABARD
  id: number;
  name: string;
  quality: string; // POOR, COMMON, UNCOMMON, RARE, EPIC, LEGENDARY
  setId?: number;
  enchant?: string;
}

export interface GearSet {
  id: number;
  name: string;
  equipped: number;
  total: number;
  pieces: { id: number; name: string; equipped: boolean }[];
  bonuses: { count: number; text: string }[];
}

export interface GoatGear {
  checkedAt: string; // ISO time the gear was last read
  render: string | null; // full-body character render
  avatar: string | null;
  items: GearItem[];
  sets: GearSet[];
}

export interface GearLogEntry {
  name: string;
  classId: number | null;
  id: number;
  item: string;
  quality: string;
  slot: string;
  set?: string;
  at: string;
  approx?: boolean;
  after?: string;
  baseline?: true; // already equipped the first time we read their gear, so the date is the read
}

interface GearFile {
  updatedAt: string;
  goats: Record<string, GoatGear>;
  items: Record<string, { ilvl: number | null; icon: string | null; quality: string | null }>;
  log: GearLogEntry[];
}

const files = import.meta.glob<GearFile>('./generated/forever-gear.json', { eager: true, import: 'default' });
const file = Object.values(files)[0] ?? null;

/** In-game item quality colors. */
export const QUALITY_HEX: Record<string, string> = {
  POOR: '#9d9d9d',
  COMMON: '#ffffff',
  UNCOMMON: '#1eff00',
  RARE: '#0070dd',
  EPIC: '#a335ee',
  LEGENDARY: '#ff8000',
  ARTIFACT: '#e6cc80',
};
export const qualityHex = (q: string | null | undefined) => QUALITY_HEX[q ?? ''] ?? QUALITY_HEX.COMMON;

export const wowheadItem = (id: number) => `https://www.wowhead.com/forever/item=${id}`;
export const iconUrl = (icon: string | null | undefined) =>
  `https://wow.zamimg.com/images/wow/icons/medium/${icon || 'inv_misc_questionmark'}.jpg`;

/** The character sheet: left column, right column, then weapons along the bottom. */
export const SLOT_LAYOUT = {
  left: ['HEAD', 'NECK', 'SHOULDER', 'BACK', 'CHEST', 'SHIRT', 'TABARD', 'WRIST'],
  right: ['HANDS', 'WAIST', 'LEGS', 'FEET', 'FINGER_1', 'FINGER_2', 'TRINKET_1', 'TRINKET_2'],
  bottom: ['MAIN_HAND', 'OFF_HAND', 'RANGED'],
};
export const SLOT_NAME: Record<string, string> = {
  HEAD: 'Head', NECK: 'Neck', SHOULDER: 'Shoulder', BACK: 'Back', CHEST: 'Chest', SHIRT: 'Shirt',
  TABARD: 'Tabard', WRIST: 'Wrist', HANDS: 'Hands', WAIST: 'Waist', LEGS: 'Legs', FEET: 'Feet',
  FINGER_1: 'Ring', FINGER_2: 'Ring', TRINKET_1: 'Trinket', TRINKET_2: 'Trinket',
  MAIN_HAND: 'Main hand', OFF_HAND: 'Off hand', RANGED: 'Ranged',
};
// Cosmetic slots don't count toward the average item level.
const COSMETIC = new Set(['SHIRT', 'TABARD']);

export interface GearView {
  checkedAt: string;
  render: string | null;
  bySlot: Record<string, GearItem & { ilvl: number | null; icon: string | null }>;
  averageIlvl: number | null;
  epics: number; // epic or better
  sets: GearSet[];
  log: GearLogEntry[]; // this goat's notable gear, newest first
}

export function gearFor(name: string): GearView | null {
  const g = file?.goats?.[name];
  if (!g) return null;
  const bySlot: GearView['bySlot'] = {};
  for (const i of g.items) {
    const info = file!.items[i.id];
    bySlot[i.slot] = { ...i, ilvl: info?.ilvl ?? null, icon: info?.icon ?? null };
  }
  const ilvls = Object.values(bySlot)
    .filter(i => !COSMETIC.has(i.slot) && i.ilvl != null)
    .map(i => i.ilvl!);
  return {
    checkedAt: g.checkedAt,
    render: g.render,
    bySlot,
    averageIlvl: ilvls.length ? Math.round((ilvls.reduce((s, n) => s + n, 0) / ilvls.length) * 10) / 10 : null,
    epics: g.items.filter(i => i.quality === 'EPIC' || i.quality === 'LEGENDARY' || i.quality === 'ARTIFACT').length,
    // Most complete first
    sets: [...g.sets].sort((a, b) => b.equipped / b.total - a.equipped / a.total || b.equipped - a.equipped),
    log: (file!.log ?? []).filter(e => e.name === name),
  };
}

export const foreverGear = file;
