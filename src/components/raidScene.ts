// The raid path as a pixel scene, in SVG units (drawn at 3x). Before the gate is a hillside staircase,
// one step and torch per day since the announcement. Past the gate the path drops into the Barrow Deeps,
// climbs the Hyjal ridge to Nordrassil, and ends at the cave in Onyxia's mound. Each boss is a silhouette
// with glowing eyes; a kill puts the eyes out and plants a gold banner.

import type { ForeverRaid } from '../data/foreverRaids';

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
const DRAGON = [
  'X.............',
  '.X..X.........',
  '..XXXX........',
  '.XXXXXXXXX....',
  'XXXEEXXXXXXXX.',
  'XXXXXXXXXXXXXX',
  '.XXXXX..XXXXXX',
  '..XX......XXX.',
];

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
        const p = { x: left + x * k, y: top + y * k, w: (end - x) * k, h: k, f: dead ? C.silDead : sil };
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

export interface Particle { x: number; y: number; dur: number; delay: number; drift: number }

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
  dead: boolean;
  frontier: boolean;
  hit: Px;
  body: Px[];
  eyes: Px[];
  delay: number; // seconds, so the eyes don't all blink together
  banner: Px[];
}

export function buildScene(opts: { days: string[]; today: string; open: boolean; raids: ForeverRaid[] }) {
  const { days, today, open, raids } = opts;
  const VH = 64;
  const STEP_W = 14;
  const SLOT = 12;
  const scenery: Px[] = [];
  const back: Px[] = []; // drawn first: cave interiors
  const steps: DayStep[] = [];
  const bosses: BossSpot[] = [];
  const spans: { key: ForeverRaid['key']; x: number; w: number }[] = [];
  const snow: Particle[] = [];
  let snowClip: Px = { x: 0, y: 0, w: 0, h: 0, f: 'none' };
  const fires: { px: Px[]; delay: number }[] = [];
  const embers: Particle[] = [];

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
  const GATE_FLOOR = 42;
  scenery.push(...ground(Math.max(0, GX - 2), 34, GATE_FLOOR, VH));

  let x = GX + 30;
  let eyeDelay = 0;
  let frontierSet = false;
  const addBoss = (raid: ForeverRaid, i: number, mask: string[], left: number, floor: number, bx: number, k = 1) => {
    const dead = i < raid.bosses.length;
    const s = sprite(mask, left, floor, dead, EYE[raid.key], SIL[raid.key], k);
    const frontier = open && !dead && !frontierSet;
    if (frontier) frontierSet = true;
    eyeDelay += 1.7;
    bosses.push({
      raid: raid.key,
      index: i,
      dead,
      frontier,
      hit: { x: left - 1, y: Math.min(s.top, floor - 11) - 1, w: s.width + 6, h: floor - Math.min(s.top, floor - 11) + 1, f: 'transparent' },
      body: s.body,
      eyes: s.eyes,
      delay: Math.round((eyeDelay % 7) * 10) / 10,
      banner: dead ? banner(bx, floor) : [],
    });
  };
  const byKey = Object.fromEntries(raids.map(r => [r.key, r])) as Record<ForeverRaid['key'], ForeverRaid>;

  // ---- Barrow Deeps: a cavern, sloping down ----
  {
    const raid = byKey['barrow-deeps'];
    const x0 = x;
    const n = raid.totalBosses;
    const W = 6 + n * SLOT + 4;
    back.push({ x: x0, y: 0, w: W, h: VH, f: C.cave });
    // Ceiling rock with stalactites, lower the deeper it goes
    for (let k = 0; k < W; k += 2) {
      const base = 8 + Math.floor((k / W) * 6);
      const drip = (k * 7 + 3) % 5;
      scenery.push({ x: x0 + k, y: 0, w: 2, h: base + (drip > 2 ? drip - 1 : 0), f: C.hill });
    }
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH));
    let f = GATE_FLOOR;
    for (let i = 0; i < n; i++) {
      const sx = x0 + 6 + i * SLOT;
      f = GATE_FLOOR + Math.round(1.5 * (i + 1));
      scenery.push(...ground(sx, SLOT, f, VH));
      const mask = SPRITES[i % SPRITES.length];
      addBoss(raid, i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
    }
    scenery.push(...ground(x0 + W - 4, 4, f, VH));
    spans.push({ key: raid.key, x: x0, w: W });
    x = x0 + W;
  }

  // ---- Hyjal Summit: open ridge, climbing to the World Tree ----
  {
    const raid = byKey['hyjal-summit'];
    const x0 = x;
    const n = raid.totalBosses;
    const start = GATE_FLOOR + Math.round(1.5 * byKey['barrow-deeps'].totalBosses);
    let f = start;
    for (let i = 0; i < n; i++) {
      const sx = x0 + i * SLOT;
      f = start - Math.round(2.8 * (i + 1));
      scenery.push(...ground(sx, SLOT, f, VH, C.snow));
      if (i % 3 === 1) scenery.push({ x: sx + 4, y: f + 5, w: 3, h: 1, f: C.speck });
      const mask = SPRITES[(i + 1) % SPRITES.length];
      addBoss(raid, i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
      // Snow settled on their heads
      const b = bosses.at(-1)!;
      const headY = Math.min(...b.body.map(r => r.y));
      for (const r of b.body) if (r.y === headY) r.f = C.snow;
    }
    // Nordrassil at the top
    const tx = x0 + n * SLOT;
    scenery.push(...ground(tx, 16, f, VH, C.snow));
    scenery.push({ x: tx + 7, y: f - 8, w: 2, h: 8, f: C.trunk });
    scenery.push({ x: tx + 2, y: f - 13, w: 12, h: 5, f: C.leaf });
    scenery.push({ x: tx + 4, y: f - 16, w: 8, h: 3, f: C.leaf });
    scenery.push({ x: tx + 6, y: f - 17, w: 4, h: 1, f: C.leaf });
    scenery.push({ x: tx + 6, y: f - 17, w: 4, h: 1, f: C.snow });
    scenery.push({ x: tx + 4, y: f - 16, w: 2, h: 1, f: C.snow }, { x: tx + 10, y: f - 16, w: 2, h: 1, f: C.snow });
    scenery.push({ x: tx + 2, y: f - 13, w: 2, h: 1, f: C.snow }, { x: tx + 12, y: f - 13, w: 2, h: 1, f: C.snow });
    const W = n * SLOT + 16;
    spans.push({ key: raid.key, x: x0, w: W });
    // Falling snow over the whole ridge
    snowClip = { x: x0, y: 0, w: W, h: VH, f: 'none' };
    const r = rand(9);
    for (let k = 0; k < 46; k++) {
      snow.push({ x: x0 + Math.floor(r() * W), y: Math.floor(r() * VH), dur: 5 + Math.round(r() * 40) / 10, delay: -Math.round(r() * 90) / 10, drift: Math.round(r() * 6) - 3 });
    }
    x = tx + 16;
    // The way down to Dustwallow
    for (let k = 0; k < 4; k++) scenery.push(...ground(x + k * 4, 4, f + (k + 1) * 6, VH));
    x += 16;
  }

  // ---- Onyxia's Lair: a mound with a cave mouth and something inside ----
  {
    const raid = byKey['onyxias-lair'];
    const o = x;
    const caveFloor = 58;
    scenery.push(
      { x: o, y: 30, w: 44, h: VH - 30, f: C.hill },
      { x: o + 4, y: 26, w: 36, h: 4, f: C.hill },
      { x: o + 10, y: 23, w: 24, h: 3, f: C.hill },
      { x: o + 10, y: 23, w: 24, h: 1, f: C.tread },
      { x: o + 4, y: 26, w: 6, h: 1, f: C.tread },
      { x: o + 34, y: 26, w: 6, h: 1, f: C.tread },
      { x: o + 6, y: 40, w: 3, h: 1, f: C.speck },
      { x: o + 37, y: 46, w: 3, h: 1, f: C.speck },
      // the mouth, lit red from inside
      { x: o + 8, y: 38, w: 28, h: caveFloor - 38, f: C.lairGlow },
      { x: o + 11, y: 36, w: 22, h: 2, f: C.lairGlow },
      { x: o + 15, y: 35, w: 14, h: 1, f: C.lairGlow },
      { x: o + 8, y: caveFloor - 6, w: 28, h: 6, f: C.lairGlowLow },
    );
    // Fires on the mound and at the mouth, embers rising
    const spots: [number, number][] = [[o + 2, 30], [o + 6, 26], [o + 13, 23], [o + 30, 23], [o + 37, 26], [o + 42, 30], [o + 10, caveFloor], [o + 34, caveFloor]];
    spots.forEach(([fx, ff], k) => fires.push({ px: fire(fx, ff), delay: Math.round(k * 0.37 * 100) / 100 }));
    const r = rand(23);
    for (let k = 0; k < 18; k++) {
      const [fx, ff] = spots[k % spots.length];
      embers.push({ x: fx - 1 + Math.floor(r() * 3), y: ff - 4, dur: 1.6 + Math.round(r() * 14) / 10, delay: -Math.round(r() * 30) / 10, drift: Math.round(r() * 6) - 3 });
    }
    addBoss(raid, 0, DRAGON, o + 8, caveFloor, o + 21, 2); // double size: she fills the mouth
    const b = bosses.at(-1)!;
    if (b.dead) b.banner = banner(o + 21, 23);
    b.hit = { x: o + 8, y: 23 - 12, w: 28, h: caveFloor - 11, f: 'transparent' };
    spans.push({ key: raid.key, x: o, w: 44 });
    x = o + 44;
  }

  return { VW: x + 2, VH, GX, GATE_DY: GATE_FLOOR - 40, back, scenery, steps, bosses, spans, snow, snowClip, fires, embers };
}
