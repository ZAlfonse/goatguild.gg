// Raid loot reserves for WoW: Forever. Reserves are managed in Discord with GoatBot; the site only shows
// them. The page fetches RESERVES_URL, GoatBot's published file, in the browser so changes show up without
// a rebuild. The shape below is the contract with the bot: see docs/data-contract.md.
//
// /data/reserves.json is still built from the hand-kept `manualReserves` as a fallback: point
// RESERVES_URL back at it if the bot is ever down for long. Character names must match the roster.

import type { ForeverRaid } from './foreverRaids';

export const RESERVES_SCHEMA_VERSION = 1;

/** Where the page reads reserves from: GoatBot's file (the goatbot stack's ReservesUrl output). */
export const RESERVES_URL = 'https://d2vuiljg5wm938.cloudfront.net/reserves.json';

export type RaidKey = ForeverRaid['key'];

export interface Reserve {
  type: 'soft' | 'hard';
  itemId: number;
  itemName: string; // kept on the reserve so the page works for items the site has no data for
  boss: string | null; // who drops it, when known
  character: string; // roster name, e.g. "Chieph Beef"
  at: string; // ISO time the reserve was made
  note?: string; // hard reserves: why, e.g. "Main tank"
}

export interface Lockout {
  id: string; // stable per raid night, e.g. "hyjal-summit-2026-12-10"
  raid: RaidKey;
  raidNight: string | null; // ISO start time of the raid
  status: 'open' | 'locked' | 'closed'; // open: taking reserves; locked: final for the raid; closed: done
  softLimit: number; // soft reserves allowed per character
  reserves: Reserve[];
}

export interface ReservesFile {
  schemaVersion: typeof RESERVES_SCHEMA_VERSION;
  updatedAt: string;
  source: 'manual' | 'goatbot';
  sample?: true; // made-up data for development; the page labels it
  lockouts: Lockout[];
}

// Hand-kept reserves, the fallback if GoatBot is down. Add a lockout per raid night.
export const manualReserves: ReservesFile = {
  schemaVersion: RESERVES_SCHEMA_VERSION,
  updatedAt: '2026-12-06T00:00:00Z',
  source: 'manual',
  lockouts: [],
};
