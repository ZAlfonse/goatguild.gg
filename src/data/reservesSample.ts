// Made-up reserves for building and checking the reserves page: open /raid-team/reserves?sample.
// Real item ids and roster names so icons and class colors resolve, but nobody reserved any of this.

import { RESERVES_SCHEMA_VERSION, type ReservesFile } from './reserves';

export const sampleReserves: ReservesFile = {
  schemaVersion: RESERVES_SCHEMA_VERSION,
  updatedAt: '2026-12-06T18:00:00Z',
  source: 'manual',
  sample: true,
  lockouts: [
    {
      id: 'hyjal-summit-2026-12-10',
      raid: 'hyjal-summit',
      raidNight: '2026-12-11T01:00:00Z',
      status: 'open',
      softLimit: 2,
      reserves: [
        { type: 'hard', itemId: 12592, itemName: 'Blackblade of Shahram', boss: 'Sample Boss One', character: 'Zet Blade', at: '2026-12-06T15:00:00Z', note: 'Main tank' },
        { type: 'soft', itemId: 12590, itemName: 'Felstriker', boss: 'Sample Boss One', character: 'Evil Zebra', at: '2026-12-06T16:10:00Z' },
        { type: 'soft', itemId: 12590, itemName: 'Felstriker', boss: 'Sample Boss One', character: 'Clo Vis', at: '2026-12-06T16:40:00Z' },
        { type: 'soft', itemId: 12462, itemName: 'Embrace of the Wind Serpent', boss: 'Sample Boss Two', character: 'Torcula Sinus', at: '2026-12-06T17:05:00Z' },
        { type: 'soft', itemId: 10847, itemName: "Dragon's Call", boss: 'Sample Boss Two', character: 'Lia Valentine', at: '2026-12-06T17:20:00Z' },
        { type: 'soft', itemId: 10847, itemName: "Dragon's Call", boss: 'Sample Boss Two', character: 'Mully Midrange', at: '2026-12-06T17:22:00Z' },
        { type: 'soft', itemId: 11684, itemName: 'Ironfoe', boss: null, character: 'Clo Vis', at: '2026-12-06T17:30:00Z' },
        { type: 'soft', itemId: 12462, itemName: 'Embrace of the Wind Serpent', boss: 'Sample Boss Two', character: 'Chieph Beef', at: '2026-12-06T17:45:00Z' },
      ],
    },
    {
      id: 'onyxias-lair-2026-12-09',
      raid: 'onyxias-lair',
      raidNight: '2026-12-10T01:00:00Z',
      status: 'locked',
      softLimit: 1,
      reserves: [
        { type: 'soft', itemId: 11726, itemName: 'Savage Gladiator Chain', boss: 'Onyxia', character: 'Evil Zebra', at: '2026-12-06T12:00:00Z' },
      ],
    },
  ],
};
