// The public JSON files under /data/, for GoatBot and anything else that wants the guild's data.
// Built from the same sources as the pages. The shapes are a contract: see docs/data-contract.md, and
// bump the schemaVersion of a file when a change would break a reader.

import { classKey, confirmedAtMax, type ForeverMember } from './foreverRoster';
import { foreverGear } from './foreverGear';
import { foreverRaids } from './foreverRaids';
import { raidLoot } from './raidLoot';
import type { RaidKey } from './reserves';

const rosterFiles = import.meta.glob<{ updatedAt: string; maxLevel: number; members: ForeverMember[] }>(
  './generated/forever-roster.json',
  { eager: true, import: 'default' },
);
const rosterFile = Object.values(rosterFiles)[0] ?? null;

const bisFiles = import.meta.glob<{
  lists: Record<string, { groups: { picks: BisPick[]; alternatives?: BisPick[] }[] }>;
}>('./generated/forever-bis.json', { eager: true, import: 'default' });
const bisFile = Object.values(bisFiles)[0] ?? null;
interface BisPick {
  ids: number[];
  name: string;
  icon: string | null;
  quality: string | null;
}

export interface PublicMember {
  name: string;
  slug: string;
  level: number | null;
  classId: number | null;
  class: string | null; // warrior, paladin, ...
  rank: number | null; // guild rank, 0 is guild master
  faction: 'ALLIANCE' | 'HORDE' | null;
  atMax: boolean;
}

export function rosterPayload() {
  const maxLevel = rosterFile?.maxLevel ?? 60;
  const members: PublicMember[] = (rosterFile?.members ?? []).map(m => ({
    name: m.name,
    slug: m.slug ?? m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    level: m.level,
    classId: m.classId,
    class: classKey(m.classId),
    rank: m.rank,
    faction: m.faction ?? null,
    atMax: (m.level ?? 0) >= maxLevel || confirmedAtMax.has(m.name),
  }));
  members.sort((a, b) => a.name.localeCompare(b.name));
  return { schemaVersion: 1, updatedAt: rosterFile?.updatedAt ?? null, maxLevel, members };
}

export interface PublicItem {
  id: number;
  name: string;
  quality: string | null; // POOR ... LEGENDARY
  ilvl: number | null;
  icon: string | null; // Wowhead icon name; https://wow.zamimg.com/images/wow/icons/medium/<icon>.jpg
}

/** Every item the site knows a name for: worn by a goat, on a BiS list, or in a raid loot table. */
export function itemsPayload() {
  const items = new Map<number, PublicItem>();
  const meta = foreverGear?.items ?? {};
  const add = (id: number, name: string, extra: Partial<PublicItem> = {}) => {
    const known = items.get(id);
    const m = meta[id];
    items.set(id, {
      id,
      name: known?.name ?? name,
      quality: known?.quality ?? m?.quality ?? extra.quality ?? null,
      ilvl: known?.ilvl ?? m?.ilvl ?? extra.ilvl ?? null,
      icon: known?.icon ?? m?.icon ?? extra.icon ?? null,
    });
  };

  for (const g of Object.values(foreverGear?.goats ?? {})) {
    for (const i of g.items) add(i.id, i.name, { quality: i.quality });
  }
  for (const e of foreverGear?.log ?? []) add(e.id, e.item, { quality: e.quality });
  for (const list of Object.values(bisFile?.lists ?? {})) {
    for (const group of list.groups) {
      for (const p of [...group.picks, ...(group.alternatives ?? [])]) {
        // A row naming several items ("A or B") has one name for all of them; only the first is safe.
        if (p.ids.length === 1) add(p.ids[0], p.name, { quality: p.quality, icon: p.icon });
      }
    }
  }
  for (const bosses of Object.values(raidLoot)) {
    for (const b of bosses) for (const i of b.items) add(i.id, i.name);
  }

  const sorted = [...items.values()].sort((a, b) => a.id - b.id);
  return { schemaVersion: 1, updatedAt: foreverGear?.updatedAt ?? null, items: Object.fromEntries(sorted.map(i => [i.id, i])) };
}

/** The raids with their bosses (killed ones from the sync, plus any in the loot tables) and loot. */
export function raidsPayload() {
  return {
    schemaVersion: 1,
    raids: foreverRaids.map(r => {
      const loot = raidLoot[r.key as RaidKey] ?? [];
      const names = [...r.bosses.map(b => b.name), ...loot.map(l => l.boss)];
      const bosses = [...new Set(names)].map(name => ({
        name,
        killed: r.bosses.some(b => b.name === name),
        loot: loot.find(l => l.boss === name)?.items.map(i => i.id) ?? [],
      }));
      return { key: r.key, name: r.name, size: r.size, totalBosses: r.totalBosses, bosses };
    }),
  };
}

export const json = (data: unknown) =>
  new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
