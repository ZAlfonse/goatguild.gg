// The raid path as a pixel scene, in SVG units (drawn at 3x). Before the gate is a hillside staircase (a camp, once open),
// one step and torch per day since the announcement. Past the gate the path drops into the Barrow Deeps,
// climbs the Hyjal ridge to The Wild King's glade under Nordrassil, and ends at the cave in Onyxia's mound. Each boss is a silhouette
// with glowing eyes; a kill puts the eyes out and plants a gold banner. The Barrow Deeps end in Sonya
// Darkhallow's chamber, the last of the eight Blizzard listed on Dec 16.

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
// abilities in Blizzard's Dec 10 post and Dec 11 and Dec 16 hotfixes, not confirmed art: fix a shape here when the real one turns out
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
  [/council|thorns/, [ // Lady Starsong and a druid in Dire Cat Form, side by side (Dec 16)
    '.XXX.....',
    '.EXE.....',
    '.XXX.....',
    'XXXXX....',
    '.XXX.X.X.',
    '.XXX.XXX.',
    '.XXX.EXE.',
    'XXXXXXXXX',
    'X.X.X.X.X',
  ]],
  [/stillwind|tracker/, [ // a tracker with a bow drawn at whoever comes up the ridge: Multi-Shot (Dec 16)
    '...XXX...',
    '...EXE...',
    '...XXX...',
    '.X..X....',
    'X.XXXXX..',
    'X..XXX...',
    'X..XXX...',
    '.X.XXX...',
    '...X.X...',
    '..XX.XX..',
  ]],
  [/nythus/, [ // roots out of every side: Rootbound Agony, Crushing Embrace (Dec 16)
    '..XXXXX..',
    '.XXXXXXX.',
    '.XEXXXEX.',
    '..XXXXX..',
    'X..XXX..X',
    '.X.XXX.X.',
    '..XXXXX..',
    '.X.XXX.X.',
    'X..XXX..X',
    '.XXX.XXX.',
    'X..X.X..X',
  ]],
  [/ravus|darlissa/, [ // more than one of them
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
  [/battalion|vaelorian/, [ // a rank of spears (Vaelorian is one of them, Dec 16)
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
  [/del'?lynar|songwood/, [ // a caster with a staff: Arcane Orb, Ruinic Tempest (Dec 16)
    'X..XXX...',
    'X.XXXXX..',
    'X.XEXEX..',
    'X..XXX...',
    'XXXXXXX..',
    'X.XXXXX..',
    'X.XXXXXX.',
    'X.XXXXXX.',
    'XXXXXXXXX',
  ]],
  [/sonya|darkhallow/, [ // hooded, a knife in each hand: Fan of Knives (Dec 16)
    '...XXX...',
    '..XXXXX..',
    '..XEXEX..',
    '..XXXXX..',
    'X.XXXXX.X',
    '.XXXXXXX.',
    '...XXX...',
    '..XXXXX..',
    '..XX.XX..',
    '.XX...XX.',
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
  return x === y || NAMED.some(([re]) => re.test(x) && re.test(y));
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
type Anim = { px: Px[]; kind: 'drip' | 'pulse' | 'bob' | 'flurry' | 'rise' | 'fan'; delay: number; fall?: number; fx?: number; fy?: number };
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
  } else if (/ravus|darlissa/.test(n)) {
    // Passion Nova: a ring at their feet that comes and goes, in pink
    const NOVA = '#E8A0B4';
    anim.push({
      px: [
        { x: sx, y: floor - 1, w: 2, h: 1, f: NOVA }, { x: sx + 9, y: floor - 1, w: 2, h: 1, f: NOVA },
        { x: sx - 1, y: floor - 3, w: 1, h: 2, f: NOVA }, { x: sx + 11, y: floor - 3, w: 1, h: 2, f: NOVA },
        { x: sx, y: floor - 5, w: 1, h: 1, f: NOVA }, { x: sx + 10, y: floor - 5, w: 1, h: 1, f: NOVA },
      ],
      kind: 'pulse', delay: 0.5,
    });
  } else if (/del'?lynar|songwood/.test(n)) {
    // An Arcane Orb drifting off the staff, and runes for the Ruinic Tempest lighting in turn on the floor
    const oy = floor - 13;
    anim.push({ px: [{ x: sx + 9, y: oy, w: 2, h: 2, f: eye }, { x: sx + 10, y: oy - 1, w: 1, h: 1, f: '#6F9BC4' }], kind: 'bob', delay: 0.3 });
    for (const [dx, d] of [[1, 0], [5, 0.9], [10, 1.8]]) {
      anim.push({ px: [{ x: sx + dx, y: floor, w: 2, h: 1, f: eye }], kind: 'pulse', delay: d });
    }
  } else if (/amethrax/.test(n)) {
    for (const [dx, d] of [[9, 0], [11, 1.2]]) {
      props.push({ x: sx + dx - (dx === 9 ? 0 : 1), y: floor - 2, w: dx === 9 ? 2 : 1, h: 2, f: '#2b2a52' });
      anim.push({ px: [{ x: sx + dx, y: floor - 3, w: 1, h: 1, f: eye }], kind: 'pulse', delay: d });
    }
  }
  return { props, anim };
}

// The last of the Barrow Deeps, from the Dec 16 hotfixes: Sonya Darkhallow's own chamber, past a doorway.
// Behind her while she stands, her Avatar of Vengeance at double size; now and then a Fan of Knives; and
// Deepening Shadows dimming the pale fires on either side.
const AVATAR = [
  '..XXXX..',
  '.XXXXXX.',
  '.XEXXEX.',
  '.XXXXXX.',
  'XXXXXXXX',
  'XXXXXXXX',
  '.XXXXXX.',
  '.XXXXXX.',
  'XXXXXXXX',
  'XXXXXXXX',
];
const CHAMBER_W = 34;
const RAVEN = [
  'XX...X...XX',
  '.XXX.X.XXX.',
  '...XXXXX...',
  '....XXX....',
  '.....X.....',
];
// The Cache of the Wardens (Dec 18 hotfixes): left by the brazier once she's down.
const cache = (x: number, floor: number): Px[] => [
  { x, y: floor - 3, w: 5, h: 3, f: C.post },
  { x, y: floor - 4, w: 5, h: 1, f: C.goldDark },
  { x: x + 2, y: floor - 2, w: 1, h: 1, f: C.gold },
];
function chamber(cx: number, floor: number, eye: string) {
  const scenery: Px[] = [
    // a vaulted ceiling, stepping up to the middle, and a doorway post on the way in
    { x: cx, y: 0, w: CHAMBER_W, h: 6, f: C.hill },
    { x: cx, y: 0, w: 4, h: 18, f: C.hill }, { x: cx + CHAMBER_W - 4, y: 0, w: 4, h: 18, f: C.hill },
    { x: cx + 4, y: 0, w: 4, h: 12, f: C.hill }, { x: cx + CHAMBER_W - 8, y: 0, w: 4, h: 12, f: C.hill },
    { x: cx + 8, y: 0, w: 4, h: 9, f: C.hill }, { x: cx + CHAMBER_W - 12, y: 0, w: 4, h: 9, f: C.hill },
    { x: cx - 1, y: 0, w: 2, h: floor - 17, f: C.tread },
    // two braziers by the walls
    { x: cx + 5, y: floor - 4, w: 1, h: 4, f: C.tread }, { x: cx + 4, y: floor - 5, w: 3, h: 1, f: C.treadHi },
    { x: cx + CHAMBER_W - 6, y: floor - 4, w: 1, h: 4, f: C.tread }, { x: cx + CHAMBER_W - 7, y: floor - 5, w: 3, h: 1, f: C.treadHi },
    // The Seat of the Raven (named in the Dec 18 hotfixes): a raven, wings open, cut into the vault
    ...RAVEN.flatMap((row, y) => [...row].flatMap((c, x) => c === 'X'
      ? [{ x: cx + Math.floor((CHAMBER_W - row.length) / 2) + x, y: 1 + y, w: 1, h: 1, f: C.treadHi }] : [])),
    { x: cx + Math.floor(CHAMBER_W / 2) - 1, y: 1, w: 1, h: 1, f: eye }, // its eye, in the raid's color
  ];
  const flames: Anim[] = [cx + 5, cx + CHAMBER_W - 6].map((x, k) => ({
    px: [{ x, y: floor - 7, w: 1, h: 2, f: eye }, { x: x - 1, y: floor - 6, w: 3, h: 1, f: '#6F9BC4' }],
    kind: 'pulse', delay: k * 1.3,
  }));
  return { scenery, flames };
}
function sonya(left: number, floor: number) {
  const avatar = sprite(AVATAR, left - 4, floor, false, '#6F9BC4', '#0e1229', 2); // centred over her
  // Knives out from her hands, fanned
  const hx = left + 4;
  const hy = floor - 6;
  const knives: Anim[] = [[-14, -4], [-12, 2], [-6, -9], [6, -9], [12, 2], [14, -4]].map(([fx, fy]) => ({
    px: [{ x: hx, y: hy, w: 1, h: 1, f: '#c9ccd6' }], kind: 'fan', delay: 0, fx, fy,
  }));
  return {
    behind: avatar.body,
    avatarEyes: { px: avatar.eyes, kind: 'pulse', delay: 1.1 } as Anim,
    blades: [{ x: left, y: floor - 6, w: 1, h: 1, f: '#9aa3c7' }, { x: left + 8, y: floor - 6, w: 1, h: 1, f: '#9aa3c7' }],
    knives,
  };
}

// Hyjal Summit, from the Dec 10 post and the Dec 11 hotfixes: what each named boss brings while it's
// standing. Bandalar's Treants, the Battalion's Phasic Rend (one of them half out of time), the Mist-Forgotten
// Horrors around Old Gloomlurker, Moonfire on Elder Minderel with Ala'ro beside him, the Ancient of Decay's
// Mycosis, Gharalis's Boiling Scream, Anara's Starfall and Singularity, and The Wild King's Dreamfall. From the
// Dec 15 hotfixes, the Fragmented Souls that drift around Kathris the Haunted. From the Dec 16 hotfixes, the
// Council of Thorns' treants and Mass Insect Swarm, Tracker Stillwind's Multi-Shot and Serrated Barb, and
// Nythus's Crushing Brambles and Emerald Lightning. No shapes for Ala'ro, the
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
  } else if (/council|thorns/.test(n)) {
    // Force of Nature: two small treants at their feet, out of step; Mass Insect Swarm hanging over them
    for (const [dx, d] of [[9, 0.3], [11, 2.1]]) {
      anim.push({ px: [{ x: sx + dx, y: floor - 3, w: 1, h: 3, f: sil }, { x: sx + dx - 1, y: floor - 3, w: 1, h: 1, f: sil }, { x: sx + dx, y: floor - 2, w: 1, h: 1, f: eye }], kind: 'bob', delay: d });
    }
    anim.push({ px: [{ x: sx + 1, y: Math.max(0, top - 3), w: 1, h: 1, f: '#9C8A3C' }, { x: sx + 3, y: Math.max(0, top - 4), w: 1, h: 1, f: '#9C8A3C' }, { x: sx + 2, y: Math.max(0, top - 2), w: 1, h: 1, f: '#9C8A3C' }], kind: 'pulse', delay: 0.7 });
  } else if (/stillwind|tracker/.test(n)) {
    // Multi-Shot: quiet, then three arrows off the bow at once, down the ridge
    for (const fy of [-3, 0, 3]) {
      anim.push({ px: [{ x: sx, y: floor - 6, w: 2, h: 1, f: '#c9ccd6' }], kind: 'fan', delay: 0.4, fx: -16, fy });
    }
    // a Serrated Barb stuck in the snow in front of him
    props.push({ x: sx - 2, y: floor - 2, w: 1, h: 2, f: '#3a4470' }, { x: sx - 3, y: floor - 2, w: 1, h: 1, f: '#9aa3c7' });
  } else if (/nythus/.test(n)) {
    // Crushing Brambles either side of him, and Emerald Lightning coming down in steps
    for (const dx of [-1, 11]) {
      props.push({ x: sx + dx, y: floor - 2, w: 2, h: 2, f: sil }, { x: sx + dx + (dx < 0 ? 0 : 1), y: floor - 3, w: 1, h: 1, f: sil });
    }
    const y = Math.max(0, top - 9);
    anim.push({
      px: [
        { x: sx + 10, y, w: 1, h: 3, f: '#3FBF6F' }, { x: sx + 9, y: y + 3, w: 1, h: 2, f: '#3FBF6F' },
        { x: sx + 10, y: y + 5, w: 1, h: 2, f: '#3FBF6F' }, { x: sx + 9, y: y + 7, w: 1, h: 1, f: '#8CFF4D' },
      ],
      kind: 'pulse', delay: 1.2,
    });
  } else if (/wild king/.test(n)) {
    for (const [dx, d] of [[0, 0], [3, 1.1], [7, 2.0], [10, 0.6], [5, 2.9]]) {
      anim.push({ px: [{ x: sx + dx, y: Math.max(0, top - 8), w: 1, h: 1, f: eye }], kind: 'flurry', delay: d });
    }
  }
  return { props, anim };
}

// The last of Hyjal, from the Dec 16 hotfixes: The Wild King's glade under Nordrassil. The trunk stands at the
// back, its lowest boughs close overhead. While he stands, Silken Tombs hang from the boughs and Wild Spirits
// circle him, one of them swelling now and then (Detonate); his Dreamfall comes down through the leaves.
const GLADE_W = 34;
function glade(gx: number, floor: number) {
  const scenery: Px[] = [
    // the trunk, with roots stepping out into the snow
    { x: gx + GLADE_W - 4, y: 0, w: 4, h: floor, f: C.trunk },
    { x: gx + GLADE_W - 6, y: floor - 2, w: 2, h: 2, f: C.trunk }, { x: gx + GLADE_W, y: floor - 3, w: 3, h: 3, f: C.trunk },
    // boughs: a band of leaves along the top, hanging lower toward the trunk
    { x: gx + 2, y: 0, w: GLADE_W + 2, h: 2, f: C.leaf },
    { x: gx + 6, y: 2, w: GLADE_W - 2, h: 2, f: C.leaf },
    { x: gx + 16, y: 4, w: GLADE_W - 14, h: 2, f: C.leaf },
    { x: gx + 6, y: 2, w: 2, h: 1, f: C.snow }, { x: gx + 12, y: 4, w: 3, h: 1, f: C.snow }, { x: gx + 22, y: 6, w: 3, h: 1, f: C.snow },
  ];
  return { scenery };
}
function wildCourt(gx: number, floor: number) {
  const props: Px[] = [];
  const anim: Anim[] = [];
  const TOMB = '#9aa3c7';
  // Silken Tombs: a thread from the boughs and a wrapped shape at the end of it
  for (const [dx, top, len] of [[3, 2, 5], [24, 6, 3]] as const) {
    props.push({ x: gx + dx + 1, y: top, w: 1, h: len, f: C.tread });
    props.push({ x: gx + dx, y: top + len, w: 3, h: 5, f: TOMB }, { x: gx + dx, y: top + len + 2, w: 3, h: 1, f: '#6b7394' });
  }
  // Wild Spirits, out of step; the middle one swells and fades
  const SPIRIT = '#BFE3FF';
  for (const [dx, dy, d] of [[2, 6, 0.2], [19, 9, 1.6]]) {
    anim.push({ px: [{ x: gx + dx, y: floor - dy, w: 2, h: 2, f: SPIRIT }], kind: 'bob', delay: d });
  }
  anim.push({ px: [{ x: gx + 20, y: floor - 5, w: 3, h: 3, f: '#6F9BC4' }, { x: gx + 21, y: floor - 4, w: 1, h: 1, f: SPIRIT }], kind: 'pulse', delay: 0.9 });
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
      label: raid.totalBosses > 1 ? { x: left + Math.floor(sp.width / 2), y: floor + 8 } : null,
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
    // A cavern, sloping down, under a ceiling of stalactites that drops the deeper it goes. The last boss
    // has a chamber of her own past a doorway, a step lower.
    const n = raid.totalBosses;
    const cx = x0 + 6 + (n - 1) * SLOT; // the chamber's left edge
    const W = 6 + (n - 1) * SLOT + CHAMBER_W + 4;
    back.push({ x: x0, y: 0, w: W, h: VH, f: C.cave });
    for (let k = 0; k < cx - x0; k += 2) {
      const base = 8 + Math.floor((k / W) * 6);
      const drip = (k * 7 + 3) % 5;
      scenery.push({ x: x0 + k, y: 0, w: 2, h: base + (drip > 2 ? drip - 1 : 0), f: C.hill });
    }
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH));
    let f = GATE_FLOOR;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      const sx = x0 + 6 + i * SLOT;
      f = GATE_FLOOR + Math.round(1.5 * (i + 1)) + (last ? 1 : 0);
      slotX.push(sx);
      floors.push(f);
      const name = slotName(raid, i);
      const mask = maskFor(name) ?? SPRITES[i % SPRITES.length];
      if (last) {
        const room = chamber(cx, f, EYE[raid.key]);
        scenery.push(...ground(cx, CHAMBER_W, f, VH), ...room.scenery);
        const left = cx + 12;
        const her = name && /sonya|darkhallow/i.test(name) && i >= raid.bosses.length ? sonya(left, f) : null;
        addBoss(i, mask, left, f, cx + 22);
        const b = bosses.at(-1)!;
        b.hit = { x: cx, y: 18, w: CHAMBER_W, h: f - 18, f: 'transparent' };
        b.label = { x: b.label!.x, y: f + 7 };
        b.anim.push(...room.flames);
        if (b.dead) scenery.push(...cache(cx + 7, f));
        if (her) {
          b.props.push(...her.behind, ...her.blades);
          b.anim.push(her.avatarEyes, ...her.knives);
        }
        continue;
      }
      scenery.push(...ground(sx, SLOT, f, VH));
      addBoss(i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
      const b = bosses.at(-1)!;
      if (b.name && !b.dead) {
        // The bottom of the stalactites over the middle of the slot
        const k = sx - x0 + 4;
        const ceiling = 8 + Math.floor((k / W) * 6);
        Object.assign(b, encounter(b.name, sx, f, ceiling, EYE[raid.key]));
      }
    }
    scenery.push(...ground(x0 + W - 4, 4, f, VH));
    herd = herdBefore(doorway, { x: cx + 2, floor: f });
    VW = x0 + W;
  } else if (raid.key === 'hyjal-summit') {
    // An open ridge in the snow, climbing to the World Tree. The last boss stands in a glade of his own
    // under Nordrassil's lowest boughs.
    const n = raid.totalBosses;
    const gx = x0 + 6 + (n - 1) * SLOT; // the glade's left edge
    const W = 6 + (n - 1) * SLOT + GLADE_W + 4;
    scenery.push(...ground(x0, 6, GATE_FLOOR, VH, C.snow));
    let f = GATE_FLOOR;
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      const sx = x0 + 6 + i * SLOT;
      // The glade is level with the last step of the ridge.
      f = last && i > 0 ? floors[i - 1] : GATE_FLOOR - Math.round(1.8 * (i + 1));
      slotX.push(sx);
      floors.push(f);
      const name = slotName(raid, i);
      const mask = maskFor(name) ?? SPRITES[(i + 1) % SPRITES.length];
      if (last) {
        const g = glade(gx, f);
        scenery.push(...ground(gx, GLADE_W + 4, f, VH, C.snow), ...g.scenery);
        addBoss(i, mask, gx + 7, f, gx + 18);
        const b = bosses.at(-1)!;
        b.hit = { x: gx, y: 5, w: GLADE_W - 6, h: f - 5, f: 'transparent' };
        const headY = Math.min(...b.body.map(r => r.y));
        if (name && /wild king/i.test(name) && !b.dead) {
          const king = hyjalEncounter(name, gx + 6, f, headY, EYE[raid.key]);
          const court = wildCourt(gx, f);
          b.props.push(...king.props, ...court.props);
          b.anim.push(...king.anim, ...court.anim);
        }
        continue;
      }
      scenery.push(...ground(sx, SLOT, f, VH, C.snow));
      if (i % 3 === 1) scenery.push({ x: sx + 4, y: f + 5, w: 3, h: 1, f: C.speck });
      addBoss(i, mask, sx + Math.floor((SLOT - mask[0].length) / 2) - 1, f, sx + SLOT - 3);
      // Snow settled on their heads
      const b = bosses.at(-1)!;
      const headY = Math.min(...b.body.map(r => r.y));
      for (const r of b.body) if (r.y === headY) r.f = C.snow;
      if (b.name && !b.dead) Object.assign(b, hyjalEncounter(b.name, sx, f, headY, EYE[raid.key]));
    }
    const tx = gx + 20; // where the herd ends up, under the tree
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

// The camp: a tent, a fire on two logs, and seats around it. Camping and its buffs are a WoW: Forever system
// (Blizzard's Dec 18 hotfixes). Seats fill in order; the left ones face the fire, the right ones face back
// at it, and the back row sits a little higher. x is the goat's left edge, dy is up from the floor.
const CAMP_W = 60;
const CAMP_FIRE = 34;
export type CampSeat = { x: number; floor: number; flip: boolean };
export interface Camp { scenery: Px[]; fire: Px[]; embers: Particle[]; seats: CampSeat[]; fireAt: Px }
const CAMP_SEATS: [number, number, boolean][] = [
  [22, 0, false], [37, 0, true], [15, -1, false], [44, -1, true],
  [19, -2, false], [48, -2, true], [41, -2, true], [11, -2, false],
];
function buildCamp(): Camp {
  const f = GATE_FLOOR;
  const scenery: Px[] = [...ground(0, CAMP_W, f, VH)];
  // Firelight on the ground around the fire
  scenery.push({ x: CAMP_FIRE - 7, y: f, w: 15, h: 1, f: '#4a3420' }, { x: CAMP_FIRE - 4, y: f, w: 9, h: 1, f: '#6b4a24' });
  scenery.push({ x: 4, y: f + 6, w: 3, h: 1, f: C.speck }, { x: 50, y: f + 10, w: 2, h: 1, f: C.speck });
  // A tent, stepping out from its pole, with a dark door
  const tc = 7;
  for (let i = 0; i < 9; i++) {
    const half = Math.floor(i * 0.7);
    scenery.push({ x: tc - half, y: f - 9 + i, w: 2 * half + 1, h: 1, f: i % 3 === 2 ? '#4a392d' : C.post });
  }
  scenery.push({ x: tc, y: f - 10, w: 1, h: 1, f: C.trunk });
  scenery.push({ x: tc - 1, y: f - 4, w: 3, h: 4, f: C.cave }, { x: tc, y: f - 5, w: 1, h: 1, f: C.cave });
  // Two logs under the fire, and stones either side
  scenery.push(
    { x: CAMP_FIRE - 3, y: f - 1, w: 7, h: 1, f: C.post },
    { x: CAMP_FIRE - 2, y: f - 1, w: 1, h: 1, f: C.trunk },
    { x: CAMP_FIRE + 2, y: f - 1, w: 1, h: 1, f: C.trunk },
    { x: CAMP_FIRE - 5, y: f - 1, w: 2, h: 1, f: C.treadHi },
    { x: CAMP_FIRE + 4, y: f - 1, w: 2, h: 1, f: C.treadHi },
  );
  const r = rand(31);
  const embers: Particle[] = [];
  for (let k = 0; k < 6; k++) {
    embers.push({ x: CAMP_FIRE - 1 + Math.floor(r() * 3), y: f - 5, dur: 1.8 + Math.round(r() * 14) / 10, delay: -Math.round(r() * 30) / 10, drift: Math.round(r() * 6) - 3 });
  }
  return {
    scenery,
    fire: fire(CAMP_FIRE, f - 1),
    embers,
    seats: CAMP_SEATS.map(([x, dy, flip]) => ({ x, floor: f + dy, flip })),
    fireAt: { x: CAMP_FIRE - 5, y: f - 6, w: 11, h: 6, f: 'transparent' },
  };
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

  // ---- Once open, a camp before the gate, for the goats at the cap who don't fit on the step or the gate ----
  const camp = open ? buildCamp() : null;

  // ---- The gate, set into the cliff ----
  const GX = open ? CAMP_W : stepDays.length * STEP_W + 2;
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
  return { VH, GX, GATE_DY: GATE_FLOOR - 40, scenery, steps, herd, panels, camp };
}
