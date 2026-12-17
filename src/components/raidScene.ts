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
// Around the next boss standing: a shade lighter than what's behind it.
const AURA: Record<ForeverRaid['key'], string> = {
  'barrow-deeps': '#1a2347',
  'hyjal-summit': '#1d2547',
  'onyxias-lair': '#1c0906',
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

// Named bosses. A fallen boss takes the shape for its name. A standing one takes the shape of the next
// name Blizzard has given (`named` in foreverRaids.ts) that nobody has killed yet, so out-of-order kills
// never leave a shape in the wrong slot. Bosses nobody has named stay placeholders. Matched on a word from
// the name, since guides spell some of them differently. Creature types are read off the names and the
// abilities in Blizzard's Dec 10 post and Dec 11 hotfixes, not confirmed art: fix a shape here when the real one turns out
// different. At most 9 wide, so the banner still fits in the slot.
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
  [/songwood|del'?lynar/, [ // robed, with a staff to hang the Arcane Orb from
    '.......X.',
    '..XXX.XXX',
    '.XXXXX.X.',
    '.XEXEX.X.',
    '.XXXXXXX.',
    'XXXXXXXX.',
    '.XXXXX.X.',
    '.XXXXX.X.',
    'XXXXXXXX.',
  ]],
  [/sonya|darkhallow/, [ // hooded, a knife out in each hand for Fan of Knives
    '...XXX...',
    '..XXXXX..',
    '..XEXEX..',
    'X..XXX..X',
    'X.XXXXX.X',
    '.XXXXXXX.',
    '..XXXXX..',
    '..XXXXX..',
    '..XX.XX..',
    '.XX...XX.',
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
  [/bandalar/, [ // bristling with thorns, which he keeps as an aura
    '.X.X.X.',
    'X.XXX.X',
    '.XEXEX.',
    'X.XXX.X',
    '.XXXXX.',
    'XXXXXXX',
    'X.XXX.X',
    '.XXXXX.',
    '.XX.XX.',
  ]],
  [/gloomlurker/, [ // hunched low, mouth open for the Gruesome Wail
    '..XXXX...',
    '.XXXXXX..',
    'XXEXEXXX.',
    'XX...XXXX',
    'XXXXXXXXX',
    '.XXXXXXXX',
    '.X.X..X.X',
    'XX.X.XX.X',
  ]],
  [/gharalis/, [ // big, with a wide open mouth for the Boiling Scream
    '..XXXXX..',
    '.XXXXXXX.',
    '.XEXXXEX.',
    '.XX...XX.',
    '.XX...XX.',
    '..XXXXX..',
    'XXXXXXXXX',
    'X.XXXXX.X',
    'X.XXXXX.X',
    '..XX.XX..',
    '.XXX.XXX.',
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
  return x === y || x.startsWith(y) || y.startsWith(x) || NAMED.some(([re]) => re.test(x) && re.test(y));
};
// Who stands in slot i: kills first, in first-kill order, then the named bosses still standing.
const slotName = (raid: ForeverRaid, i: number): string | null => {
  const killed = raid.bosses;
  const standing = raid.named.filter(n => !killed.some(k => sameBoss(k.name, n)));
  return (i < killed.length ? killed[i].name : standing[i - killed.length]) ?? null;
};
const maskFor = (name: string | null) => {
  const n = name?.toLowerCase();
  return n ? NAMED.find(([re]) => re.test(n))?.[1] : undefined;
};

// Barrow Deeps, from the Dec 10 post: what each named boss brings into its slot while it's standing.
// Broodweaver Arrax hangs over Khalith, Elder Tangleclaw keeps his four totems, the Well of Sorrow
// drips Corrupted Tears, Amethrax sits among geodes, and Chillhowl brings stalagmites and a blizzard.
const TOTEM = { earth: '#9C5A3C', fire: '#FF7A1A', wind: '#d8e2f0', water: '#6F9BC4' };
const ARRAX = ['X.X.X', '.EXE.', 'XXXXX', 'X.X.X'];
type Anim = { px: Px[]; kind: 'drip' | 'pulse' | 'bob' | 'flurry' | 'rise' | 'breathe' | 'throw'; delay: number; fall?: number; to?: [number, number] };
const ARCANE = '#a9b8ff';
const PINK = '#FFA3B1';
const HEART = ['X.X', 'XXX', '.X.'];
function encounter(name: string, sx: number, floor: number, ceiling: number, eye: string) {
  const props: Px[] = [];
  const anim: Anim[] = [];
  const n = name.toLowerCase();
  if (/chillhowl/.test(n)) {
    props.push({ x: sx + 10, y: floor - 6, w: 1, h: 2, f: C.tread }, { x: sx + 9, y: floor - 4, w: 3, h: 4, f: C.tread });
    props.push({ x: sx + 10, y: ceiling, w: 1, h: 3, f: C.hill });
    [[1, 0], [4, 0.9], [7, 1.8], [10, 2.6], [2, 3.3], [6, 4.1]].forEach(([dx, d], k) =>
      anim.push({ px: [{ x: sx + dx, y: ceiling + 2 + (k % 3) * 3, w: 1, h: 1, f: C.snow }], kind: 'flurry', delay: d }));
  } else if (/khalith|dreadspinner/.test(n)) {
    const top = floor - 17;
    props.push({ x: sx + 4, y: ceiling, w: 1, h: top - ceiling, f: C.tread });
    const px: Px[] = [];
    ARRAX.forEach((row, y) => [...row].forEach((c, x) => {
      if (c !== '.') px.push({ x: sx + 2 + x, y: top + y, w: 1, h: 1, f: c === 'E' ? eye : SIL['barrow-deeps'] });
    }));
    anim.push({ px, kind: 'bob', delay: 0 });
  } else if (/tangleclaw/.test(n)) {
    // Two between his roots, two beside him; the tip of each is its element.
    for (const [dx, h, f] of [[0, 2, TOTEM.earth], [4, 2, TOTEM.fire], [9, 3, TOTEM.wind], [11, 3, TOTEM.water]] as const) {
      props.push({ x: sx + dx, y: floor - h, w: 1, h, f: C.treadHi });
      anim.push({ px: [{ x: sx + dx, y: floor - h - 1, w: 1, h: 1, f }], kind: 'pulse', delay: dx * 0.4 });
    }
  } else if (/well of sorrow/.test(n)) {
    for (const [dx, d] of [[2, 0], [6, 1.6], [4, 3.1]]) {
      const y = ceiling + 1;
      anim.push({ px: [{ x: sx + dx, y, w: 1, h: 1, f: '#4f7aa0' }], kind: 'drip', delay: d, fall: floor - 5 - y });
    }
  } else if (/songwood|del'?lynar/.test(n)) {
    // From the Dec 16 hotfixes: the Arcane Orb over his staff, and the runes of the Runic Tempest in the floor
    anim.push({ px: [{ x: sx + 6, y: floor - 11, w: 3, h: 1, f: ARCANE }, { x: sx + 7, y: floor - 12, w: 1, h: 3, f: ARCANE }], kind: 'pulse', delay: 0 });
    for (const [dx, d] of [[0, 0.5], [4, 1.5], [10, 1]]) anim.push({ px: [{ x: sx + dx, y: floor, w: 1, h: 1, f: ARCANE }], kind: 'pulse', delay: d });
  } else if (/ravus|darlissa/.test(n)) {
    // Passion Nova along the ground, and something hanging between the two of them for the charmed
    anim.push({ px: [{ x: sx - 1, y: floor - 1, w: 11, h: 1, f: PINK }], kind: 'pulse', delay: 0.8 });
    const px: Px[] = [];
    HEART.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') px.push({ x: sx + 3 + x, y: floor - 13 + y, w: 1, h: 1, f: PINK }); }));
    anim.push({ px, kind: 'bob', delay: 0 });
  } else if (/amethrax/.test(n)) {
    for (const [dx, d] of [[9, 0], [11, 1.2]]) {
      props.push({ x: sx + dx - (dx === 9 ? 0 : 1), y: floor - 2, w: dx === 9 ? 2 : 1, h: 2, f: '#2b2a52' });
      anim.push({ px: [{ x: sx + dx, y: floor - 3, w: 1, h: 1, f: eye }], kind: 'pulse', delay: d });
    }
  }
  return { props, anim };
}

// Hyjal Summit, from the Dec 10 post and the Dec 11 hotfixes: what each named boss brings while it's
// standing. Bandalar's Treants, the Battalion's Phasic Rend (one of them half out of time), the Mist-Forgotten
// Horrors around Old Gloomlurker, Moonfire on Elder Minderel with Ala'ro beside him, the Ancient of Decay's
// Mycosis, Gharalis's Boiling Scream, Anara's Starfall and Singularity, and The Wild King's Dreamfall. From the
// Dec 15 hotfixes, the Fragmented Souls that drift around Kathris the Haunted. No shapes for Ala'ro, the
// Horrors, or the Souls beyond a glint: nobody has said what they look like.
// Out here there's no ceiling; `top` is the top of the boss's own sprite.
const MOON = '#FFE7A8';
const SAPLING = ['X.X', '.X.', 'XEX', '.X.', 'X.X'];
function hyjalEncounter(name: string, sx: number, floor: number, top: number, eye: string) {
  const props: Px[] = [];
  const anim: Anim[] = [];
  const n = name.toLowerCase();
  const sil = SIL['hyjal-summit'];
  if (/bandalar/.test(n)) {
    const px: Px[] = [];
    SAPLING.forEach((row, y) => [...row].forEach((c, x) => {
      if (c !== '.') px.push({ x: sx + 9 + x, y: floor - SAPLING.length + y, w: 1, h: 1, f: c === 'E' ? eye : sil });
    }));
    anim.push({ px, kind: 'bob', delay: 0.8 });
  } else if (/battalion/.test(n)) {
    anim.push({
      px: [
        { x: sx + 10, y: floor - 7, w: 1, h: 7, f: '#3a4470' },
        { x: sx + 11, y: floor - 5, w: 1, h: 3, f: '#3a4470' },
        { x: sx + 11, y: floor - 5, w: 1, h: 1, f: eye },
      ],
      kind: 'pulse', delay: 0.4,
    });
  } else if (/gloomlurker/.test(n)) {
    // Mist in front of him, thickening and thinning, with eyes in it
    anim.push({ px: [{ x: sx, y: floor - 2, w: 12, h: 1, f: '#2d3559' }, { x: sx + 2, y: floor - 3, w: 6, h: 1, f: '#2d3559' }], kind: 'pulse', delay: 0 });
    anim.push({ px: [{ x: sx + 9, y: floor - 1, w: 1, h: 1, f: eye }, { x: sx + 11, y: floor - 1, w: 1, h: 1, f: eye }], kind: 'pulse', delay: 1.3 });
  } else if (/minder/.test(n)) {
    const y = Math.max(0, top - 12);
    anim.push({ px: [{ x: sx + 4, y, w: 1, h: top - y, f: MOON }], kind: 'pulse', delay: 0.6 });
    anim.push({ px: [{ x: sx + 10, y: floor - 6, w: 1, h: 1, f: eye }, { x: sx + 11, y: floor - 6, w: 1, h: 1, f: eye }], kind: 'pulse', delay: 1.9 });
  } else if (/ancient of decay/.test(n)) {
    props.push({ x: sx + 10, y: floor - 1, w: 1, h: 1, f: '#3a4470' }, { x: sx + 9, y: floor - 2, w: 3, h: 1, f: '#4a3a5c' });
    for (const [dx, d] of [[10, 0], [9, 1.4], [11, 2.7]]) {
      anim.push({ px: [{ x: sx + dx, y: floor - 3, w: 1, h: 1, f: eye }], kind: 'rise', delay: d });
    }
  } else if (/gharalis/.test(n)) {
    for (const [dx, d] of [[3, 0], [5, 0.9], [4, 1.8]]) {
      anim.push({ px: [{ x: sx + dx, y: top + 3, w: 1, h: 1, f: '#9aa3c7' }], kind: 'rise', delay: d });
    }
  } else if (/anara/.test(n)) {
    // Starfall marks the ground, then lands; the Singularity hangs to one side
    for (const [dx, d] of [[9, 0], [11, 2.2]]) {
      const y = Math.max(0, top - 10);
      props.push({ x: sx + dx, y: floor, w: 1, h: 1, f: '#6F9BC4' });
      anim.push({ px: [{ x: sx + dx, y, w: 1, h: 1, f: MOON }], kind: 'drip', delay: d, fall: floor - 1 - y });
    }
    const oy = Math.max(1, top - 4);
    anim.push({
      px: [
        { x: sx + 9, y: oy, w: 3, h: 3, f: '#6F9BC4' },
        { x: sx + 10, y: oy - 1, w: 1, h: 5, f: '#6F9BC4' },
        { x: sx + 8, y: oy + 1, w: 5, h: 1, f: '#6F9BC4' },
        { x: sx + 10, y: oy + 1, w: 1, h: 1, f: '#05060d' },
      ],
      kind: 'bob', delay: 1,
    });
  } else if (/kathris|haunted/.test(n)) {
    // Broken-off pieces of a soul, each a different shape, drifting out of step with each other
    const SHARD = '#8f9cc4';
    const pieces: [Px[], number][] = [
      [[{ x: sx + 9, y: floor - 9, w: 2, h: 1, f: SHARD }, { x: sx + 10, y: floor - 8, w: 1, h: 1, f: eye }], 0],
      [[{ x: sx + 11, y: floor - 5, w: 1, h: 2, f: SHARD }, { x: sx + 10, y: floor - 4, w: 1, h: 1, f: SHARD }], 1.4],
      [[{ x: sx, y: Math.max(0, top - 3), w: 1, h: 1, f: SHARD }, { x: sx + 1, y: Math.max(0, top - 4), w: 1, h: 1, f: eye }], 2.6],
    ];
    for (const [px, d] of pieces) anim.push({ px, kind: 'bob', delay: d });
  } else if (/wild king/.test(n)) {
    for (const [dx, d] of [[0, 0], [3, 1.1], [7, 2.0], [10, 0.6], [5, 2.9]]) {
      anim.push({ px: [{ x: sx + dx, y: Math.max(0, top - 8), w: 1, h: 1, f: eye }], kind: 'flurry', delay: d });
    }
  }
  return { props, anim };
}

// Sonya Darkhallow, the last name in all three Barrow Deeps posts, waits in a chamber of her own at the
// bottom. From the Dec 16 hotfixes: her Avatar of Vengeance stands behind her (a 2x shadow of her own shape,
// its eyes coming and going), Deepening Shadows creep over the floor, and Fan of Knives goes out from both
// hands at once.
const AVATAR = '#0f1328';
const KNIFE = '#c9ccd6';
function sonyaChamber(mask: string[], left: number, floor: number, eye: string) {
  const props: Px[] = [];
  const anim: Anim[] = [];
  const k = 2;
  const aw = mask[0].length * k;
  const ax = left + Math.floor(mask[0].length / 2) - Math.floor(aw / 2);
  const atop = floor - mask.length * k - 2; // a little behind and above her
  const eyes: Px[] = [];
  mask.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return;
    const p = { x: ax + x * k, y: atop + y * k, w: k, h: k, f: AVATAR };
    if (c === 'E') eyes.push({ ...p, f: eye });
    else props.push(p);
  }));
  anim.push({ px: eyes, kind: 'breathe', delay: 0 });
  // Deepening Shadows: dark patches over the floor, in front of her and behind
  anim.push({ px: [{ x: left - 12, y: floor, w: 7, h: 1, f: '#0b0e1c' }, { x: left - 8, y: floor - 1, w: 3, h: 1, f: '#0b0e1c' }], kind: 'pulse', delay: 0 });
  anim.push({ px: [{ x: left + 12, y: floor, w: 5, h: 1, f: '#0b0e1c' }], kind: 'pulse', delay: 1.3 });
  // Fan of Knives, out of both hands (columns 0 and 8 of her mask, three rows below the top)
  const hy = floor - mask.length + 3;
  for (const [hx, to] of [[0, [-7, -3]], [0, [-8, 0]], [0, [-6, 3]], [8, [7, -3]], [8, [8, 0]], [8, [6, 3]]] as const) {
    anim.push({ px: [{ x: left + hx, y: hy, w: 1, h: 1, f: KNIFE }], kind: 'throw', delay: 0, to: [to[0], to[1]] });
  }
  return { props, anim };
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
  name: string | null; // a kill's name, or one Blizzard has given; null while it's a placeholder
  aura: Px[]; // the next boss standing looms a little
  props: Px[]; // bits of its encounter, standing only
  anim: Anim[];
  label: { x: number; y: number } | null; // where its slot number goes
  dead: boolean;
  frontier: boolean;
  hit: Px;
  body: Px[];
  eyes: Px[];
  delay: number; // seconds, so the eyes don't all blink together
  banner: Px[];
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
  let snowClip: Px | null = null;
  let eyeDelay = 0;
  const frontier = raid.bosses.length < raid.totalBosses ? raid.bosses.length : -1; // -1: cleared
  const floors: number[] = []; // floor under each boss slot
  const slotX: number[] = [];

  const addBoss = (i: number, mask: string[], left: number, floor: number, bx: number, k = 1) => {
    const dead = i < raid.bosses.length;
    const sp = sprite(mask, left, floor, dead, EYE[raid.key], SIL[raid.key], k);
    eyeDelay += 1.7;
    const looms = open && i === frontier && raid.key !== 'onyxias-lair';
    // A one-pixel glow that follows the outline of the next boss standing (every run of the shape,
    // grown a pixel each way, drawn behind it).
    const aura: Px[] = looms
      ? [...sp.body, ...sp.eyes].flatMap(r => [
          { x: r.x - k, y: r.y, w: r.w + 2 * k, h: r.h, f: AURA[raid.key] },
          { x: r.x, y: r.y - k, w: r.w, h: r.h + 2 * k, f: AURA[raid.key] },
        ]).filter(r => r.y + r.h <= floor)
      : [];
    bosses.push({
      raid: raid.key,
      index: i,
      name: slotName(raid, i),
      aura,
      props: [],
      anim: [],
      label: raid.totalBosses > 1 ? { x: left + Math.floor(sp.width / 2), y: Math.min(floor + 8, VH - 2) } : null,
      dead,
      frontier: open && i === frontier,
      hit: { x: left - 1, y: Math.min(sp.top, floor - 11) - 1, w: sp.width + 6, h: floor - Math.min(sp.top, floor - 11) + 1, f: 'transparent' },
      body: sp.body,
      eyes: sp.eyes,
      delay: Math.round((eyeDelay % 7) * 10) / 10,
      banner: dead ? banner(bx, floor) : [],
    });
  };
  // The herd waits one slot short of the next boss standing; at the start, on the landing.
  const herdBefore = (landing: HerdSpot, end: HerdSpot): HerdSpot =>
    frontier === -1 ? end : frontier === 0 ? landing : { x: slotX[frontier - 1], floor: floors[frontier - 1] };

  let VW = x0;
  let herd: HerdSpot | null = null;
  const doorway: HerdSpot = { x: x0 - 22, floor: GATE_FLOOR }; // inside the gate's arch

  if (raid.key === 'barrow-deeps') {
    // A cavern, sloping down, under a ceiling of stalactites that drops the deeper it goes. The last slot
    // is a vaulted chamber a step lower, wider than the rest.
    const n = raid.totalBosses;
    const CHAMBER = 30;
    const W = 6 + (n - 1) * SLOT + CHAMBER + 4;
    const cx = x0 + 6 + (n - 1) * SLOT; // the chamber's left edge
    back.push({ x: x0, y: 0, w: W, h: VH, f: C.cave });
    for (let k = 0; k < W; k += 2) {
      const base = 8 + Math.floor((k / W) * 6);
      const j = x0 + k - cx;
      if (j >= 0 && j < CHAMBER) {
        // The vault: stepping up toward the middle, no drips
        const rise = 2 * Math.floor(Math.min(j + 1, CHAMBER - j - 1) / 4);
        scenery.push({ x: x0 + k, y: 0, w: 2, h: Math.max(4, base + 2 - rise), f: C.hill });
        continue;
      }
      const drip = (k * 7 + 3) % 5;
      scenery.push({ x: x0 + k, y: 0, w: 2, h: base + (drip > 2 ? drip - 1 : 0), f: C.hill });
    }
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH));
    let f = GATE_FLOOR;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      const sx = x0 + 6 + i * SLOT;
      f = GATE_FLOOR + Math.round(1.5 * (i + 1)) + (last ? 2 : 0);
      slotX.push(sx);
      floors.push(f);
      scenery.push(...ground(sx, last ? CHAMBER : SLOT, f, VH));
      const mask = maskFor(slotName(raid, i)) ?? SPRITES[i % SPRITES.length];
      const left = last ? cx + 16 : sx + Math.floor((SLOT - mask[0].length) / 2) - 1;
      addBoss(i, mask, left, f, last ? left + mask[0].length + 2 : sx + SLOT - 3);
      const b = bosses.at(-1)!;
      if (b.name && !b.dead) {
        if (last && /sonya|darkhallow/i.test(b.name)) Object.assign(b, sonyaChamber(mask, left, f, EYE[raid.key]));
        else {
          // The bottom of the stalactites over the middle of the slot
          const k = sx - x0 + 4;
          const ceiling = 8 + Math.floor((k / W) * 6);
          Object.assign(b, encounter(b.name, sx, f, ceiling, EYE[raid.key]));
        }
      }
    }
    scenery.push(...ground(x0 + W - 4, 4, f, VH));
    herd = herdBefore(doorway, { x: cx + 2, floor: f });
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
      const mask = maskFor(slotName(raid, i)) ?? SPRITES[(i + 1) % SPRITES.length];
      addBoss(i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
      // Snow settled on their heads
      const b = bosses.at(-1)!;
      const headY = Math.min(...b.body.map(r => r.y));
      for (const r of b.body) if (r.y === headY) r.f = C.snow;
      if (b.name && !b.dead) Object.assign(b, hyjalEncounter(b.name, sx, f, headY, EYE[raid.key]));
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

  return { key: raid.key, VW: VW + 2, back, scenery, bosses, snow, snowClip, fires, embers, herd: open ? herd : null };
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
