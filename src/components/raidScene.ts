// The raid path as a pixel scene, in SVG units (drawn at 3x). Before the gate is a hillside staircase,
// one step and torch per day since the announcement. Past the gate the path drops into the Barrow Deeps,
// climbs the Hyjal ridge to Nordrassil, and ends at the cave in Onyxia's mound. Each boss is a silhouette
// with glowing eyes; a kill puts the eyes out and plants a gold banner. Bosses stand in slot order
// (bossSlots): the ones Blizzard has named first, in its order. Named Barrow Deeps bosses get touches
// from their encounters in Blizzard's Dec 10 post, and the next one standing casts a shadow on the wall.

import { bossSlots, type BossSlot, type ForeverRaid } from '../data/foreverRaids';

export type Px = { x: number; y: number; w: number; h: number; f: string };

const C = {
  hill: '#1a2040',
  speck: '#141936',
  tread: '#2d3559',
  treadHi: '#3a4470',
  cave: '#070912',
  silDead: '#232946', // a fallen boss fades to rock
  gold: '#FFC20E',
  goldDark: '#B5850A',
  post: '#5b4636',
  ember: '#FF7A1A',
  trunk: '#2a2418',
  snow: '#d8e2f0',
  lairGlow: '#1c0906',
  maw: '#B5361B',
  lairGlowLow: '#2e0f07',
  leaf: '#1d3328',
};
const EYE: Record<ForeverRaid['key'], string> = {
  'barrow-deeps': '#BFE3FF', // barrow wights
  'hyjal-summit': '#8CFF4D', // fel
  'onyxias-lair': '#FF7A1A',
};
// Shapes are barely there; the eyes do the work. In the cave a touch lighter than the dark, outside
// a touch darker than the sky.
const SIL: Record<ForeverRaid['key'], string> = {
  'barrow-deeps': '#141932',
  'hyjal-summit': '#090b17',
  'onyxias-lair': '#080306', // black against the glow of her cave
};
export const RAID_HUE: Record<ForeverRaid['key'], string> = {
  'barrow-deeps': '#5E8C6A',
  'hyjal-summit': '#6F9BC4',
  'onyxias-lair': '#B5523B',
};

// X is body, E is an eye. Bottom row stands on the floor.
const SPRITES = [
  [ // hooded caster
    '...X...',
    '..XXX..',
    '.XXXXX.',
    '.XEXEX.',
    '.XXXXX.',
    'XXXXXXX',
    '.XXXXX.',
    '.XXXXX.',
    'XXXXXXX',
  ],
  [ // brute
    '.XXXXX.',
    '.XEXEX.',
    'XXXXXXX',
    'XXXXXXX',
    'XXXXXXX',
    'X.XXX.X',
    '..X.X..',
    '..X.X..',
    '.XX.XX.',
  ],
  [ // beast, in profile
    '.XX......',
    'XEXXXXXX.',
    'XXXXXXXXX',
    '.XXXXXXX.',
    '.X.X..X.X',
    '.X.X..X.X',
  ],
  [ // horned
    'X.....X',
    'X.XXX.X',
    '.XEXEX.',
    '.XXXXX.',
    '..XXX..',
    '.XXXXX.',
    'XXXXXXX',
    'X.XXX.X',
    '..X.X..',
    '.XX.XX.',
  ],
];
// Onyxia in profile, facing the tunnel: horns, open jaw (F, lit from inside), a long neck lowered at
// whoever comes down it, raised wings with a scalloped edge, and a tail ending in a spade.
const DRAGON = [
  '...............X.......X....',
  '...............XX.....XX....',
  '..X.X..........XXX...XXX....',
  '...XXX.........XXXX.XXXX....',
  'XXXXEXX........XXXXXXXXX....',
  '.FFXXXXX......XXXXXXXXXX....',
  'XXX.XXXX.....XXXXXXXXXXX....',
  '......XXX...XX.XX.XX.XXX....',
  '.......XXX..X..X..X..XX.....',
  '........XXXXXXXXXXXXXXXX....',
  '.........XXXXXXXXXXXXXXXXX..',
  '.........XXXXXXXXXXXXXX..XX.',
  '..........XX.XX.....XX.XX..X',
  '..........XX.XX.....XX..XXXX',
  '.........XXX.XX....XXX...XX.',
];

// Named bosses. A boss in a named slot (Blizzard's post, or a kill) takes the shape for its name. In a
// raid Blizzard hasn't named, a standing one takes the shape of the next name on the datamined roster
// that nobody has killed yet, so out-of-order kills never leave a shape in the wrong slot. Matched on a word from the name, since guides spell some of them differently.
// Creature types are read off the names and datamined spells, not confirmed art: fix a shape here when
// the real one turns out different. At most 9 wide, so the banner still fits in the slot.
const NAMED: [RegExp, string[]][] = [
  [/chillhowl/, [ // wolf, sitting, snout up
    '..X......',
    '.XX......',
    '.XEX.....',
    '.XXX.....',
    '.XXXX....',
    '.XXXXX...',
    'XXXXXXX..',
    '.XXXXXXXX',
    '.X.X.XX..',
  ]],
  [/tangleclaw|ancient of decay/, [ // treant
    'X.X...X.X',
    '.XX.X.XX.',
    '..XXXXX..',
    '...XXX...',
    '..XEXEX..',
    '..XXXXX..',
    '.XXXXXXX.',
    'X.XXXXX.X',
    '..XX.XX..',
    '.XX...XX.',
  ]],
  [/dreadspinner|khalith/, [ // spider
    '...XXX...',
    '..XXXXX..',
    'X.XXXXX.X',
    '.XXXXXXX.',
    'X.XEXEX.X',
    '.X.XXX.X.',
    'X..X.X..X',
    'X.......X',
  ]],
  [/well of sorrow/, [ // something rising out of a well
    '...XXX...',
    '..XEXEX..',
    '...XXX...',
    '....X....',
    'XXXXXXXXX',
    '.X.....X.',
    '.XXXXXXX.',
    '.XXXXXXX.',
  ]],
  [/amethrax/, [ // crystal giant
    '.X.....X.',
    'XX.XXX.XX',
    'XXXXXXXXX',
    '.XXEXEXX.',
    '..XXXXX..',
    '.XXXXXXX.',
    'X.XXXXX.X',
    '..XX.XX..',
    '..XX.XX..',
    '.XXX.XXX.',
  ]],
  [/ravus|darlissa|council/, [ // more than one of them
    '.XXX.XXX.',
    '.EXE.EXE.',
    '.XXX.XXX.',
    '..X...X..',
    '.XXX.XXX.',
    'XXXXXXXXX',
    '.XXX.XXX.',
    '.XXX.XXX.',
    '.X.X.X.X.',
  ]],
  [/battalion/, [ // a rank of spears
    '..X..X..X',
    'XEXXEXXEX',
    'XXXXXXXXX',
    'XXXXXXXXX',
    'X.XX.XX.X',
    'X.XX.XX.X',
  ]],
  [/sylvestris|anara/, [ // night elf, ears up
    'X.XXX.X',
    '.XXXXX.',
    '.XEXEX.',
    '..XXX..',
    '.XXXXX.',
    'XXXXXXX',
    '.XXXXX.',
    '.XXXXX.',
    'XXXXXXX',
  ]],
  [/kathris|haunted/, [ // ghost
    '..XXX..',
    '.XXXXX.',
    '.XEXEX.',
    '.XXXXX.',
    'XXXXXXX',
    'XXXXXXX',
    '.XXXXX.',
    'XX.X.XX',
    'X..X..X',
  ]],
  [/minder/, [ // frozen in a block of ice
    'XXXXXXXXX',
    'X...X...X',
    'X..XXX..X',
    'X..EXE..X',
    'X..XXX..X',
    'X.XXXXX.X',
    'X..XXX..X',
    'X..X.X..X',
    'XXXXXXXXX',
  ]],
  [/wild king/, [ // antlers
    'X.X...X.X',
    '.XX...XX.',
    '..X...X..',
    '..XXXXX..',
    '..XEXEX..',
    '...XXX...',
    '.XXXXXXX.',
    'XXXXXXXXX',
    'X.XXXXX.X',
    'X.XXXXX.X',
    '..XX.XX..',
    '.XXX.XXX.',
  ]],
];
const sameBoss = (a: string, b: string) => {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  return x === y || NAMED.some(([re]) => re.test(x) && re.test(y));
};
const namedMask = (raid: ForeverRaid, slots: BossSlot[], i: number) => {
  let name = slots[i]?.name;
  // A raid Blizzard hasn't named yet borrows shapes from the datamined roster, never its names.
  if (!name && raid.named.length === 0) {
    const killed = raid.bosses;
    const standing = raid.roster.filter(n => !killed.some(k => sameBoss(k.name, n)));
    name = standing[i - killed.length];
  }
  const key = name?.toLowerCase();
  return key ? NAMED.find(([re]) => re.test(key))?.[1] : undefined;
};

// ---- Barrow Deeps: touches from the encounters (Blizzard, Dec 10) ----
// Each named boss can take extra floor to its left (`width`) and draws its own props. Props are part of
// the boss: they go dark with it. Particles (Chillhowl's Blizzard, the Well's Corrupted Tears) stop.
const TOTEM_TIPS = ['#9C5A3C', '#FF7A1A', '#d8e2f0', '#4A90D9']; // Earth, Fire, Wind, Water
const GEODE = '#262b55';
interface Touch {
  width: number;
  props: (sx: number, floor: number, ceil: number) => { body: Px[]; lights: Px[] };
  particles?: { fill: string; count: number; dx: number; w: number; dur: number; above: number };
}
const stalagmite = (x: number, floor: number, h: number): Px[] => [
  { x: x + 1, y: floor - h, w: 1, h: h - 2, f: C.tread },
  { x, y: floor - 2, w: 3, h: 2, f: C.tread },
];
const TOUCHES: [RegExp, Touch][] = [
  [/chillhowl/, { // Stalagmite Upheaval, and a Blizzard in the cave
    width: 5,
    props: (sx, floor) => ({ body: [...stalagmite(sx, floor, 5), ...stalagmite(sx + 3, floor, 3)], lights: [] }),
    particles: { fill: '#BFE3FF', count: 10, dx: 0, w: 17, dur: 3.2, above: 0 },
  }],
  [/khalith|dreadspinner/, { // Broodweaver Arrax, hanging over the fight
    width: 0,
    props: (sx, floor, ceil) => {
      const y = floor - 19;
      return {
        body: [
          { x: sx + 9, y: ceil, w: 1, h: y - ceil, f: C.tread },
          { x: sx + 8, y, w: 3, h: 2, f: SIL['barrow-deeps'] },
          { x: sx + 7, y: y + 1, w: 1, h: 2, f: SIL['barrow-deeps'] },
          { x: sx + 11, y: y + 1, w: 1, h: 2, f: SIL['barrow-deeps'] },
        ],
        lights: [{ x: sx + 8, y: y + 2, w: 1, h: 1, f: '' }, { x: sx + 10, y: y + 2, w: 1, h: 1, f: '' }],
      };
    },
  }],
  [/amethrax/, { // Geode Pulse: crystals in the floor, each with a glint
    width: 5,
    props: (sx, floor) => ({
      body: [
        { x: sx + 1, y: floor - 4, w: 1, h: 4, f: GEODE }, { x: sx, y: floor - 2, w: 3, h: 2, f: GEODE },
        { x: sx + 3, y: floor - 2, w: 1, h: 2, f: GEODE },
      ],
      lights: [{ x: sx + 1, y: floor - 4, w: 1, h: 1, f: '' }, { x: sx + 3, y: floor - 2, w: 1, h: 1, f: '' }],
    }),
  }],
  [/tangleclaw/, { // Earth, Fire, Wind, and Water totems
    width: 8,
    props: (sx, floor) => ({
      body: TOTEM_TIPS.map((_, k) => ({ x: sx + 1 + k * 2, y: floor - 4 - (k % 2), w: 1, h: 4 + (k % 2), f: SIL['barrow-deeps'] })),
      lights: TOTEM_TIPS.map((f, k) => ({ x: sx + 1 + k * 2, y: floor - 5 - (k % 2), w: 1, h: 1, f })),
    }),
  }],
  [/well of sorrow/, { // Corrupted Tears, falling into it
    width: 0,
    props: () => ({ body: [], lights: [] }),
    particles: { fill: '#5E8C6A', count: 6, dx: 2, w: 5, dur: 4.5, above: 4 },
  }],
];

// The far end of the Deeps: the cell that held Illidan for 10,000 years (Blizzard's raid overview).
// One bar is gone.
const PRISON_W = 18;
function prison(x: number, floor: number): Px[] {
  const top = floor - 15;
  const px: Px[] = [{ x: x + 2, y: top, w: 14, h: 2, f: C.tread }];
  for (const bx of [2, 5, 8, 14]) px.push({ x: x + bx, y: top + 2, w: 1, h: 13, f: C.tread });
  px.push({ x: x + 11, y: top + 2, w: 1, h: 3, f: C.tread }, { x: x + 11, y: floor - 2, w: 1, h: 2, f: C.tread });
  // A chain from the beam, and the open shackle at the end of it
  for (let k = 0; k < 6; k += 2) px.push({ x: x + 6, y: top + 2 + k, w: 1, h: 1, f: C.treadHi });
  px.push({ x: x + 6, y: top + 8, w: 2, h: 1, f: C.treadHi }, { x: x + 7, y: top + 9, w: 1, h: 1, f: C.treadHi });
  return px;
}

function sprite(mask: string[], left: number, floor: number, dead: boolean, eye: string, sil: string, k = 1) {
  const body: Px[] = [];
  const eyes: Px[] = [];
  const top = floor - mask.length * k;
  // One rect per horizontal run, not per pixel.
  mask.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const c = row[x];
      let end = x;
      while (end < row.length && row[end] === c) end++;
      if (c !== '.') {
        const p = { x: left + x * k, y: top + y * k, w: (end - x) * k, h: k, f: dead ? C.silDead : c === 'F' ? C.maw : sil };
        if (c === 'E' && !dead) eyes.push({ ...p, f: eye });
        else body.push(p);
      }
      x = end;
    }
  });
  return { body, eyes, top, width: mask[0].length * k };
}

const banner = (x: number, floor: number): Px[] => [
  { x, y: floor - 11, w: 1, h: 11, f: C.goldDark },
  { x: x + 1, y: floor - 11, w: 4, h: 3, f: C.gold },
  { x: x + 1, y: floor - 8, w: 2, h: 1, f: C.gold },
];

const ground = (x: number, w: number, floor: number, vh: number, tread = C.tread): Px[] => [
  { x, y: floor, w, h: vh - floor, f: C.hill },
  { x, y: floor, w, h: 1, f: tread },
];

// A small fire: rows from the tip down, Y tip, G gold, E ember, R deep red.
const FIRE = ['.Y.', '.G.', 'EGE', 'RER'];
const FIRE_HUE: Record<string, string> = { Y: '#FFE38A', G: '#FFC20E', E: '#FF7A1A', R: '#B5361B' };
const fire = (cx: number, floor: number): Px[] =>
  FIRE.flatMap((row, y) =>
    [...row].flatMap((c, x) => (c === '.' ? [] : [{ x: cx - 1 + x, y: floor - FIRE.length + y, w: 1, h: 1, f: FIRE_HUE[c] }])),
  );

// Deterministic scatter, so every build draws the same snow.
const rand = (seed: number) => {
  let t = seed;
  return () => {
    t = (t * 1103515245 + 12345) % 2147483648;
    return t / 2147483648;
  };
};

// `end`: where it stops falling (the floor, or the rim of a well); the bottom of the scene by default.
export interface Particle { x: number; y: number; dur: number; delay: number; drift: number; fill?: string; end?: number }

export interface DayStep {
  d: string;
  lit: boolean;
  tread: Px;
  treadTop: Px;
  flame: Px[];
}
export interface BossSpot {
  raid: ForeverRaid['key'];
  index: number;
  name: string | null; // null: not named yet
  dead: boolean;
  frontier: boolean;
  hit: Px;
  body: Px[];
  eyes: Px[];
  delay: number; // seconds, so the eyes don't all blink together
  banner: Px[];
  shadow: Px[]; // the next boss standing, cast large on the wall behind
}
// Where the goats at the cap stand: x of the herd's left edge and the floor under their hooves.
export type HerdSpot = { x: number; floor: number };
export interface RaidPanel {
  key: ForeverRaid['key'];
  VW: number;
  back: Px[];
  scenery: Px[];
  bosses: BossSpot[];
  snow: Particle[];
  snowClip: Px | null;
  fires: { px: Px[]; delay: number }[];
  embers: Particle[];
  herd: HerdSpot | null;
  landmarks: { title: string; px: Px[] }[];
}

const VH = 64;
const STEP_W = 14;
const SLOT = 12;
const GATE_FLOOR = 42;

// Each raid is drawn on its own, starting just past the gate at x0; tabs switch between them.
function raidPanel(raid: ForeverRaid, x0: number, open: boolean): RaidPanel {
  const back: Px[] = [];
  const scenery: Px[] = [];
  const bosses: BossSpot[] = [];
  const snow: Particle[] = [];
  const fires: { px: Px[]; delay: number }[] = [];
  const embers: Particle[] = [];
  const landmarks: { title: string; px: Px[] }[] = [];
  let snowClip: Px | null = null;
  let eyeDelay = 0;
  const slots = bossSlots(raid);
  const frontier = slots.findIndex(s => !s.kill); // -1: cleared
  const floors: number[] = []; // floor under each boss slot
  const slotX: number[] = [];

  const addBoss = (i: number, mask: string[], left: number, floor: number, bx: number, k = 1) => {
    const dead = !!slots[i]?.kill;
    const sp = sprite(mask, left, floor, dead, EYE[raid.key], SIL[raid.key], k);
    eyeDelay += 1.7;
    bosses.push({
      raid: raid.key,
      index: i,
      name: slots[i]?.name ?? null,
      dead,
      frontier: open && i === frontier,
      hit: { x: left - 1, y: Math.min(sp.top, floor - 11) - 1, w: sp.width + 6, h: floor - Math.min(sp.top, floor - 11) + 1, f: 'transparent' },
      body: sp.body,
      eyes: sp.eyes,
      delay: Math.round((eyeDelay % 7) * 10) / 10,
      banner: dead ? banner(bx, floor) : [],
      shadow: [],
    });
  };
  // The herd waits one slot short of the next boss standing; at the start, on the landing.
  const herdBefore = (landing: HerdSpot, end: HerdSpot): HerdSpot =>
    frontier === -1 ? end : frontier === 0 ? landing : { x: slotX[frontier - 1], floor: floors[frontier - 1] };

  let VW = x0;
  let herd: HerdSpot | null = null;
  const doorway: HerdSpot = { x: x0 - 22, floor: GATE_FLOOR }; // inside the gate's arch

  if (raid.key === 'barrow-deeps') {
    // A cavern, sloping down, under a ceiling of stalactites that drops the deeper it goes, to the old
    // prison at the far end
    const n = raid.totalBosses;
    const touch = (i: number) => {
      const name = slots[i]?.name?.toLowerCase();
      return name ? TOUCHES.find(([re]) => re.test(name))?.[1] : undefined;
    };
    const widths = slots.map((_, i) => SLOT + (touch(i)?.width ?? 0));
    const W = 6 + widths.reduce((a, b) => a + b, 0) + PRISON_W + 2;
    const ceilAt = (k: number) => 8 + Math.floor((k / W) * 6) + 3; // a little under the stalactite base
    back.push({ x: x0, y: 0, w: W, h: VH, f: C.cave });
    for (let k = 0; k < W; k += 2) {
      const base = 8 + Math.floor((k / W) * 6);
      const drip = (k * 7 + 3) % 5;
      scenery.push({ x: x0 + k, y: 0, w: 2, h: base + (drip > 2 ? drip - 1 : 0), f: C.hill });
    }
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH));
    const r = rand(31);
    let f = GATE_FLOOR;
    let sx = x0 + 6;
    for (let i = 0; i < n; i++) {
      const t = touch(i);
      const extra = t?.width ?? 0;
      f = GATE_FLOOR + Math.round(1.5 * (i + 1));
      slotX.push(sx);
      floors.push(f);
      scenery.push(...ground(sx, widths[i], f, VH));
      const mask = namedMask(raid, slots, i) ?? SPRITES[i % SPRITES.length];
      const left = sx + extra + Math.floor((SLOT - mask[0].length) / 2) - 1;
      addBoss(i, mask, left, f, sx + extra + SLOT - 3);
      const b = bosses.at(-1)!;
      if (t) {
        const { body, lights } = t.props(sx, f, ceilAt(sx - x0));
        b.body.unshift(...body.map(p => (b.dead ? { ...p, f: C.silDead } : p)));
        if (b.dead) b.body.push(...lights.map(p => ({ ...p, f: C.silDead })));
        else b.eyes.push(...lights.map(p => ({ ...p, f: p.f || EYE[raid.key] })));
        if (t.particles && !b.dead) {
          const q = t.particles;
          for (let k = 0; k < q.count; k++) {
            const end = f - q.above;
            snow.push({ x: sx + q.dx + Math.floor(r() * q.w), y: Math.floor(r() * end), end, dur: q.dur + Math.round(r() * 20) / 10, delay: -Math.round(r() * 60) / 10, drift: Math.round(r() * 2) - 1, fill: q.fill });
          }
        }
      }
      // The next boss standing looms: the same shape at twice the size, faint on the wall behind
      if (open && i === frontier) {
        const big = sprite(mask, left + Math.floor(mask[0].length / 2) - mask[0].length, f, false, '', '#0d1121', 2);
        b.shadow = [...big.body, ...big.eyes.map(p => ({ ...p, f: '#0d1121' }))];
      }
      sx += widths[i];
    }
    const px = sx;
    scenery.push(...ground(px, PRISON_W + 2, f, VH));
    landmarks.push({ title: "The old prison. Its last tenant left some time ago.", px: prison(px, f) });
    if (snow.length) snowClip = { x: x0, y: 0, w: W, h: VH, f: 'none' };
    herd = herdBefore(doorway, { x: slotX[n - 1], floor: f });
    VW = x0 + W;
  } else if (raid.key === 'hyjal-summit') {
    // An open ridge in the snow, climbing to the World Tree
    const n = raid.totalBosses;
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH, C.snow));
    let f = GATE_FLOOR;
    for (let i = 0; i < n; i++) {
      const sx = x0 + 6 + i * SLOT;
      f = GATE_FLOOR - Math.round(1.8 * (i + 1));
      slotX.push(sx);
      floors.push(f);
      scenery.push(...ground(sx, SLOT, f, VH, C.snow));
      if (i % 3 === 1) scenery.push({ x: sx + 4, y: f + 5, w: 3, h: 1, f: C.speck });
      const mask = namedMask(raid, slots, i) ?? SPRITES[(i + 1) % SPRITES.length];
      addBoss(i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
      // Snow settled on their heads
      const b = bosses.at(-1)!;
      const headY = Math.min(...b.body.map(r => r.y));
      for (const r of b.body) if (r.y === headY) r.f = C.snow;
    }
    // Nordrassil at the top
    const tx = x0 + 6 + n * SLOT;
    scenery.push(...ground(tx, 18, f, VH, C.snow));
    scenery.push({ x: tx + 7, y: f - 8, w: 2, h: 8, f: C.trunk });
    scenery.push({ x: tx + 2, y: f - 13, w: 12, h: 5, f: C.leaf });
    scenery.push({ x: tx + 4, y: f - 16, w: 8, h: 3, f: C.leaf });
    scenery.push({ x: tx + 6, y: f - 17, w: 4, h: 1, f: C.snow });
    scenery.push({ x: tx + 4, y: f - 16, w: 2, h: 1, f: C.snow }, { x: tx + 10, y: f - 16, w: 2, h: 1, f: C.snow });
    scenery.push({ x: tx + 2, y: f - 13, w: 2, h: 1, f: C.snow }, { x: tx + 12, y: f - 13, w: 2, h: 1, f: C.snow });
    const W = 6 + n * SLOT + 18;
    // Falling snow over the whole ridge
    snowClip = { x: x0, y: 0, w: W, h: VH, f: 'none' };
    const r = rand(9);
    for (let k = 0; k < 46; k++) {
      snow.push({ x: x0 + Math.floor(r() * W), y: Math.floor(r() * VH), dur: 5 + Math.round(r() * 40) / 10, delay: -Math.round(r() * 90) / 10, drift: Math.round(r() * 6) - 3 });
    }
    herd = herdBefore(doorway, { x: tx, floor: f });
    VW = x0 + W;
  } else {
    // A tunnel from the gate, stepping down through the rock to her chamber. Her glow spills up the
    // last of it; fires burn along the way and on the ground above.
    const TUN_STEP = 6;
    const tunnel = [42, 45, 48, 51, 54, 57]; // floor of each tunnel step
    const caveFloor = 58;
    const cx = x0 + tunnel.length * TUN_STEP; // the chamber's left edge
    const CW = 88; // room to spare around her: she's 56 wide and 30 tall at 2x
    const end = cx + CW + 6;
    // The rock: the ground above, rising into a mound over the chamber
    const surface: [number, number, number][] = [[x0, 12, 16], [x0 + 12, 12, 19], [cx - 12, 12, 14], [cx, 8, 10], [cx + 8, CW - 16, 7], [cx + CW - 8, 8, 10], [cx + CW, end - cx - CW, 15]];
    for (const [sx, w, top] of surface) {
      scenery.push({ x: sx, y: top, w, h: VH - top, f: C.hill });
      scenery.push({ x: sx, y: top, w, h: 1, f: C.tread });
    }
    scenery.push({ x: x0 + 15, y: 24, w: 3, h: 1, f: C.speck }, { x: cx + 2, y: 18, w: 3, h: 1, f: C.speck }, { x: cx + CW - 5, y: 21, w: 2, h: 1, f: C.speck });
    // The passage, a jagged ceiling 11 above each step
    tunnel.forEach((f, i) => {
      const tx = x0 + i * TUN_STEP;
      const glow = i >= tunnel.length - 2;
      const lip = (i * 5) % 3;
      scenery.push({ x: tx, y: f - 11 + lip, w: TUN_STEP, h: 11 - lip, f: glow ? '#120607' : C.cave });
      scenery.push({ x: tx, y: f, w: TUN_STEP, h: 1, f: C.tread });
    });
    // The chamber, lit red from inside
    scenery.push(
      // a vaulted ceiling, stepping up to the middle
      { x: cx, y: 24, w: CW, h: caveFloor - 24, f: C.lairGlow },
      { x: cx + 5, y: 20, w: CW - 10, h: 4, f: C.lairGlow },
      { x: cx + 14, y: 16, w: CW - 28, h: 4, f: C.lairGlow },
      { x: cx + 26, y: 13, w: CW - 52, h: 3, f: C.lairGlow },
      { x: cx, y: caveFloor - 6, w: CW, h: 6, f: C.lairGlowLow },
      { x: cx, y: caveFloor, w: CW, h: 1, f: '#3a1408' },
    );
    // Fires: two in the tunnel, two at the chamber's sides, two on the mound above
    const spots: [number, number][] = [[x0 + 8, tunnel[1]], [x0 + 21, tunnel[3]], [cx + 3, caveFloor], [cx + CW - 3, caveFloor], [cx + 12, 7], [cx + CW - 13, 7]];
    spots.forEach(([fx, ff], k) => fires.push({ px: fire(fx, ff), delay: Math.round(k * 0.37 * 100) / 100 }));
    const r = rand(23);
    for (let k = 0; k < 18; k++) {
      const [fx, ff] = spots[k % spots.length];
      embers.push({ x: fx - 1 + Math.floor(r() * 3), y: ff - 4, dur: 1.6 + Math.round(r() * 14) / 10, delay: -Math.round(r() * 30) / 10, drift: Math.round(r() * 6) - 3 });
    }
    addBoss(0, DRAGON, cx + 22, caveFloor, cx + 12, 2); // double size, set back from the tunnel
    const b = bosses.at(-1)!;
    // On a kill the banner goes in the chamber, between her and the tunnel
    b.hit = { x: cx, y: 13, w: CW, h: caveFloor - 13, f: 'transparent' };
    // Waiting at the door, or in the chamber once she's down
    herd = frontier === -1 ? { x: x0 + 20, floor: tunnel[4] } : doorway;
    VW = end;
  }

  return { key: raid.key, VW: VW + 2, back, scenery, bosses, snow, snowClip, fires, embers, herd: open ? herd : null, landmarks };
}

export function buildScene(opts: { days: string[]; today: string; open: boolean; raids: ForeverRaid[] }) {
  const { days, today, open, raids } = opts;
  const scenery: Px[] = [];
  const steps: DayStep[] = [];

  // ---- The hillside up to the gate ----
  const dayFloor = (i: number) => 60 - (i + 1) * 3;
  const stepDays = open ? [] : days.slice(0, -1);
  stepDays.forEach((d, i) => {
    const x = i * STEP_W;
    const f = dayFloor(i);
    const lit = d.localeCompare(today) <= 0;
    scenery.push({ x, y: f, w: STEP_W, h: VH - f, f: C.hill });
    scenery.push({ x: x + 3 + ((i * 5) % 7), y: f + 6 + ((i * 3) % 5), w: 2, h: 1, f: C.speck });
    scenery.push({ x: x + 8 - ((i * 2) % 5), y: f + 12 + ((i * 7) % 4), w: 3, h: 1, f: C.speck });
    scenery.push({ x: x + 11, y: f - 5, w: 1, h: 5, f: C.post });
    steps.push({
      d,
      lit,
      tread: { x: x + 1, y: f, w: STEP_W - 2, h: 2, f: lit ? C.goldDark : C.tread },
      treadTop: { x: x + 1, y: f, w: STEP_W - 2, h: 1, f: lit ? C.gold : C.treadHi },
      flame: [
        { x: x + 11, y: f - 7, w: 1, h: 1, f: C.ember },
        { x: x + 11, y: f - 6, w: 1, h: 1, f: C.gold },
      ],
    });
  });

  // ---- The gate, set into the cliff ----
  const GX = open ? 0 : stepDays.length * STEP_W + 2;
  scenery.push(...ground(Math.max(0, GX - 2), 34, GATE_FLOOR, VH));

  // Before the opening the herd waits on today's step, or at the gate on the day itself.
  let todayStep = 0;
  stepDays.forEach((d, i) => { if (d.localeCompare(today) <= 0) todayStep = i; });
  const herd: HerdSpot | null = open
    ? null
    : todayStep === stepDays.length - 1 && today > stepDays.at(-1)!
      ? { x: GX - 8, floor: GATE_FLOOR }
      : { x: todayStep * STEP_W, floor: dayFloor(todayStep) };

  const panels = raids.map(r => raidPanel(r, GX + 30, open));
  return { VH, GX, GATE_DY: GATE_FLOOR - 40, scenery, steps, herd, panels };
}
