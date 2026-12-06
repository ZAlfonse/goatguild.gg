// Loot tables for the WoW: Forever raids, kept by hand. Published at /data/raids.json so GoatBot can
// offer only items that drop in the raid being reserved. Empty until the drops are known; add a boss
// with its items as they're confirmed (item ids from Wowhead's /forever/ pages).

import type { RaidKey } from './reserves';

export interface LootItem {
  id: number;
  name: string;
}

export interface BossLoot {
  boss: string;
  items: LootItem[];
}

export const raidLoot: Record<RaidKey, BossLoot[]> = {
  'barrow-deeps': [],
  'hyjal-summit': [],
  'onyxias-lair': [],
};
