// WoW: Forever gear for goats at level 50 and up, written by scripts/update-site-data.mjs from the
// Blizzard equipment API, with item levels and icons from Wowhead. Missing until the first sync with
// someone that high, in which case `foreverGear` is null.
// Goats below the cap only get gear on their own page (gearFor). Herd-wide views (herdBis, gearLog)
// and everything built on them, like the raid team, count only goats at the cap.

import { foreverRoster } from './foreverRoster';

export interface GearItem {
  slot: string; // HEAD, NECK, ..., MAIN_HAND, OFF_HAND, RANGED, TABARD
  id: number;
  inv?: string; // Blizzard inventory type, e.g. TWOHWEAPON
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

/** One slot of a BiS list, scored against what the goat wears. */
export interface BisSlot {
  label: string; // the slot group: Head, Ring, Trinket, Main hand, Off hand, Ranged...
  id: number;
  name: string;
  source: string | null; // where it comes from, e.g. "Baron Rivendare (Stratholme Undead)"
  enchant?: string;
  alternatives: { name: string; source: string | null }[];
  status: 'bis' | 'alt' | 'missing'; // a ranked-BiS item is equipped / another listed item is / neither
  current: { id: number; name: string; quality: string } | null; // what's in that slot now
}

/** Every item the guide lists for a slot group, in its order, with the guide's rank wording. */
export interface BisGuideGroup {
  label: string; // Head, Ring, Trinket, Main hand...
  slots: number; // 2 for rings and trinkets
  options: {
    id: number;
    ids?: number[]; // one row naming several items ("A or B")
    name: string;
    rank: string | null; // "BiS", "Great", "Good - Hit", "Other option"...
    bis: boolean; // counts as BiS (gold)
    source: string | null;
    icon: string | null;
    quality: string | null;
    worn?: true;
  }[];
}

export interface BisProgress {
  list: string; // "druid/feral-tank"
  title: string; // "Feral (Tank) Druid"
  url: string;
  updated: string | null; // YYYY-MM-DD, when the source last changed the list
  have: number; // slots holding an item the guide ranks BiS
  alt: number; // slots holding another listed item; have + alt is progress through the list
  total: number;
  slots: BisSlot[];
  guide?: BisGuideGroup[];
  offSpec?: { list: string; title: string; have: number; alt: number; total: number };
  setByHand?: boolean; // the list was chosen by hand (bear or cat, full melee or weaving), not from talents
  offTalents?: boolean; // the hand-set list follows the inactive talent spec; offSpec is the active one
}

export interface GoatGear {
  checkedAt: string; // ISO time the gear was last read
  render: string | null; // full-body character render
  avatar: string | null;
  talents?: { active: boolean; trees: Record<string, number> }[] | null; // active group first
  items: GearItem[];
  sets: GearSet[];
  bis?: BisProgress | null;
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
  baseline?: true; // already worn before it counted (first read, or before it was on their list)
  bis?: true; // ranked BiS on the goat's list
  listed?: true; // a listed alternative on the goat's list
}

interface GearFile {
  updatedAt: string;
  goats: Record<string, GoatGear>;
  items: Record<string, { ilvl: number | null; icon: string | null; quality: string | null }>;
  log: GearLogEntry[];
  bisHistory?: Record<string, Record<string, number | [number, number]>>; // day -> name -> [slots on the list, of which BiS] (older days: BiS only)
}

const files = import.meta.glob<GearFile>('./generated/forever-gear.json', { eager: true, import: 'default' });
const file = Object.values(files)[0] ?? null;

const capNames = new Set(
  (foreverRoster?.members ?? []).filter(m => m.level >= foreverRoster!.maxLevel).map(m => m.name),
);
const atCap = (name: string) => capNames.has(name);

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
  bis: BisProgress | null;
  bisJourney: { day: string; on: number; bis: number }[]; // slots on the list per day, and how many BiS, oldest first
  talents: { active: boolean; trees: Record<string, number> }[];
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
    bis: g.bis ?? null,
    bisJourney: bisJourney(name),
    talents: g.talents ?? [],
  };
}

/** Wowhead icon for any item the sync has looked up (equipped items and BiS targets). */
export const itemInfo = (id: number) => file?.items?.[id] ?? null;

function bisJourney(name: string) {
  const h = file?.bisHistory ?? {};
  return Object.keys(h).sort().filter(d => h[d][name] != null).map(day => {
    const v = h[day][name];
    return Array.isArray(v) ? { day, on: v[0], bis: v[1] } : { day, on: v, bis: v };
  });
}

/** Share of the list worn: ranked BiS and listed alternatives both count. */
export const onList = (b: BisProgress) => (b.have + b.alt) / b.total;
/** True BiS is gold; listed alternatives take the class color. */
export const BIS_GOLD = '#FFC20E';
export const bisCellStyle = (status: BisSlot['status'], hex: string) =>
  // a light top edge keeps gold apart from yellow-ish class colors (rogue, druid)
  status === 'bis' ? `background: ${BIS_GOLD}; box-shadow: inset 0 2px 0 #FFE7A8` : status === 'alt' ? `background: ${hex}` : 'background: #202846';

/** Everyone at the cap with a BiS list, furthest along first. */
export function herdBis() {
  return Object.entries(file?.goats ?? {})
    .filter(([name, g]) => g.bis && atCap(name))
    .map(([name, g]) => ({ name, bis: g.bis! }))
    .sort((a, b) => onList(b.bis) - onList(a.bis) || b.bis.have - a.bis.have || a.name.localeCompare(b.name));
}

export const foreverGear = file;

/** Every notable piece the herd has put on, newest first (BiS, listed, set pieces, epics). */
export const gearLog = (): GearLogEntry[] => (file?.log ?? []).filter(e => atCap(e.name));

export type Role = 'tank' | 'healer' | 'damage';
/** The role a BiS list is for. Lists are "class/spec[/build]"; the tank and healer specs are named here. */
export const roleOf = (list: string): Role =>
  /^(warrior|paladin)\/protection|^druid\/feral-tank/.test(list) ? 'tank'
  : /\/restoration|^priest\/(holy|discipline)|^paladin\/holy/.test(list) ? 'healer'
  : 'damage';

/** Everyone at the cap with a BiS list, by the role that list is for, in arrival order within each role. */
export function herdRoles() {
  const order = new Map((foreverRoster?.summit ?? []).map((s, i) => [s.name, i]));
  const goats = herdBis()
    .map(({ name, bis }) => ({ name, title: bis.title, role: roleOf(bis.list) }))
    .sort((a, b) => (order.get(a.name) ?? 99) - (order.get(b.name) ?? 99));
  return (['tank', 'healer', 'damage'] as Role[]).map(role => ({ role, goats: goats.filter(g => g.role === role) }));
}
