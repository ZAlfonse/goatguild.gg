// "By source": a goat's BiS guide regrouped by where each item comes from. The guides' source column is
// free text, written differently in each of Wowhead's guides ("Baron Rivendare (Stratholme)", "Baron
// Rivendare - Stratholme", plain "Baron Rivendare"), so this sorts each one into a place (raid, dungeon,
// zone) or a kind of source (crafting, reputation, PvP, a vendor, world drops, quests).
// Bosses and quests named without their place are matched by what the other guides say: anything written
// before a place name ("Kirtonos the Herald" in "Kirtonos the Herald - Scholomance") is learned as being
// there. An item whose own source says nothing usable takes the place another guide gives the same item.

import { foreverRaids } from './foreverRaids';
import { foreverGear, type BisGuideGroup } from './foreverGear';

export type SourceKind =
  | 'raid' | 'dungeon' | 'zone' | 'quest' | 'crafted' | 'reputation' | 'pvp' | 'vendor' | 'world' | 'other';

interface Place {
  name: string;
  kind: 'raid' | 'dungeon' | 'zone';
  re: RegExp;
  strip?: RegExp; // what to take out of the source text for the detail line, when more than `re`
}

const PLACES: Place[] = [
  { name: 'The Barrow Deeps', kind: 'raid', re: /\b(?:the )?barrows? deeps?\b/i },
  { name: 'Hyjal Summit', kind: 'raid', re: /\bhyjal summit\b/i, strip: /\bhyjal summit\b|\bmount hyjal\b/gi },
  { name: "Onyxia's Lair", kind: 'raid', re: /\bonyxia'?s lair\b/i },
  { name: 'Blackrock Spire', kind: 'dungeon', re: /\b(?:(?:upper|lower) )?blackrock spire\b|\b[ul]brs\b/i },
  { name: 'Blackrock Depths', kind: 'dungeon', re: /\bblackrock depths\b|\bbrd\b/i },
  { name: 'Stratholme', kind: 'dungeon', re: /\bstratholme(?: (?:live|undead))?\b/i },
  { name: 'Scholomance', kind: 'dungeon', re: /\bscholomance\b/i },
  { name: 'Dire Maul', kind: 'dungeon', re: /\bdire maul(?: (?:east|west|north))?\b/i },
  { name: 'Maraudon', kind: 'dungeon', re: /\bmaraudon\b/i },
  { name: "Zul'Farrak", kind: 'dungeon', re: /\bzul'?farrak\b/i },
  { name: "The Temple of Atal'Hakkar", kind: 'dungeon', re: /\b(?:the )?temple of atal'?hakkar\b|\bsunken temple\b/i },
  { name: 'Uldaman', kind: 'dungeon', re: /\buldaman\b/i },
  { name: 'Gnomeregan', kind: 'dungeon', re: /\bgnomeregan\b/i },
  { name: 'Blackfathom Deeps', kind: 'dungeon', re: /\bblackfathom deeps\b/i },
  // New in Forever; the guides don't say which are instances, so they sit with the zones
  { name: 'Blackmaw Hold', kind: 'zone', re: /\bblackmaw hold\b/i },
  { name: 'Alcaz Prison', kind: 'zone', re: /\balcaz prison\b/i },
  { name: "The Shaper's Terrace", kind: 'zone', re: /\b(?:the )?shaper'?s terrace\b/i },
  { name: 'The Drowned City', kind: 'zone', re: /\b(?:the )?drowned city\b/i },
  { name: 'Mount Hyjal', kind: 'zone', re: /\bmount hyjal\b/i },
  ...[
    'Western Plaguelands', 'Eastern Plaguelands', 'Silithus', 'Azshara', 'Feralas', 'Stranglethorn Vale',
    "Un'Goro Crater", 'The Hinterlands', 'Winterspring', 'Tanaris', 'Burning Steppes', 'Searing Gorge',
    'Felwood', 'Thousand Needles', 'Arathi Highlands', 'The Barrens',
  ].map((name): Place => ({ name, kind: 'zone', re: new RegExp(`\\b${name.replace(/^The /, '(?:the )?')}\\b`, 'i') })),
];
const PLACE_BY_NAME = new Map(PLACES.map(p => [p.name, p]));

const PROFESSIONS = ['Tailoring', 'Leatherworking', 'Blacksmithing', 'Enchanting', 'Engineering', 'Alchemy'];
const CRAFTED = /\b(?:tailoring|leatherworking|blacksmithing|enchanting|enchanters|engineering|alchemy|crafted)\b|^(?:pattern|plans|formula|schematic|recipe):/i;
const PIX = /pix xizzix|tarnished undermine real/i;
const DARKMOON = /darkmoon|\btickets?\b|\bdeck\b/i;
// Battlegrounds, their factions, and honor ranks
const PVP = /\bpvp\b|\brank \d+\b|\bhonor\b|alterac valley|arathi basin|warsong gulch|stormpike|frostwolf|league of arathor|\bdefilers\b|silverwing sentinels|warsong outriders|hero of the (?:stormpike|frostwolf)/i;
const REPUTATION = /\b(?:exalted|revered|honored|friendly)\b|\breputation\b|the watchers|darkspear (?:raiders|islands)|theramore expeditionary force|timbermaw hold|argent dawn|cenarion circle|barkskin burrow|everlook/i;
// The Dungeon Set 2 chain, by name or by its quests
const TIER_HALF = /\bt(?:ier )?0\.5\b|^0\.5 quest|anthion's parting words|just compensation|saving the best for last|an earnest proposition|^deliana\b.*\bmokvar\b/i;
const WORLD = /\bworld\b|\bboe\b|\brandom\b/i;
const QUEST = /\bquest/i;
// Text before a place name that names nothing in particular, so isn't worth learning
const GENERIC = /^(?:quests?|questline|drop|zone drop|token|unknown(?: boss)?|raid drop|dungeon|legendary questline)$|\b(?:trash|boe|multiple|several|various|all)\b|\bquest\b/i;

export interface SourceGroup {
  key: string;
  name: string;
  kind: SourceKind;
}
const GROUPS: Record<Exclude<SourceKind, 'raid' | 'dungeon' | 'zone' | 'crafted'>, SourceGroup> = {
  quest: { key: 'quests', name: 'Quests', kind: 'quest' },
  reputation: { key: 'reputation', name: 'Reputation', kind: 'reputation' },
  pvp: { key: 'pvp', name: 'PvP', kind: 'pvp' },
  vendor: { key: 'pix', name: 'Pix Xizzix', kind: 'vendor' },
  world: { key: 'world', name: 'World drops', kind: 'world' },
  other: { key: 'other', name: 'Unsorted', kind: 'other' },
};
const TIER_HALF_GROUP: SourceGroup = { key: 'tier-half', name: 'The .5 quest', kind: 'quest' };
const DARKMOON_GROUP: SourceGroup = { key: 'darkmoon', name: 'Darkmoon Faire', kind: 'vendor' };
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const placeGroup = (p: Place): SourceGroup => ({ key: slugOf(p.name), name: p.name, kind: p.kind });
const craftGroup = (prof: string | null): SourceGroup =>
  ({ key: slugOf(prof ?? 'crafted'), name: prof ?? 'Crafted', kind: 'crafted' });

export interface Sorted {
  group: SourceGroup;
  detail: string | null; // the source text with the group's own name taken out
  guessed?: true; // from another guide's entry for the item, or because the source names the item itself
}

/** The source text minus the place it's grouped under: "Chillhowl in The Barrow Deeps" -> "Chillhowl". */
function detailOf(text: string, place: Place): string | null {
  const strip = place.strip ?? new RegExp(place.re.source, 'gi');
  let t = text
    .replace(strip, ' ')
    .replace(/\(\s*[-/,:]\s*/g, '(')
    .replace(/\s*[-/,:]\s*\)/g, ')')
    .replace(/\(\s*\)/g, '')
    .replace(/\s*[-/,:]\s*\(/g, ' (')
    .replace(/\s+([-/,:])(?:\s*[-/,:])+/g, ' $1')
    .replace(/\s+/g, ' ')
    .replace(/\s+,/g, ',')
    .replace(/^(?:\s|[-/,:])+|(?:\s|[-/,:]|\b(?:in|and|from)\b)+$/gi, '')
    .trim();
  // "Hyjal Summit (Trash Drop)" leaves "(Trash Drop)"; a place cut from inside parentheses leaves one of them
  t = t.replace(/^\(([^()]*)\)$/, '$1');
  if ((t.match(/\(/g) ?? []).length !== (t.match(/\)/g) ?? []).length) t = t.replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
  // Tier tokens name the token first: "Corrupted Boots of the Warden / Tracker Stillwind" -> boss first
  t = t.replace(/^(Corrupted [^/:]+?)\s*[/:]\s*(.+)$/, '$2 ($1)')
    .replace(/^(.+?)\s*(?:\s-|:|\btoken:)\s*(Corrupted .+)$/i, '$1 ($2)');
  return t || null;
}

/** Bosses, quests and NPCs, as named before a place in any guide, to the place they're named with most. */
function learnPrefixes(texts: string[], raidBosses: [string, string][]): [string, Place][] {
  const votes = new Map<string, Map<string, number>>();
  const vote = (prefix: string, place: string, n = 1) => {
    const k = prefix.toLowerCase();
    const m = votes.get(k) ?? new Map<string, number>();
    m.set(place, (m.get(place) ?? 0) + n);
    votes.set(k, m);
  };
  for (const text of texts) {
    let first: { at: number; place: Place } | null = null;
    for (const p of PLACES) {
      const at = text.search(p.re);
      if (at > 0 && (!first || at < first.at)) first = { at, place: p };
    }
    if (!first) continue;
    // "Quest A or Quest B, and Boss in Place": only the last source is in that place, and each of its
    // alternatives ("Warlord's Command / Maxwell's Mission", one per faction) is learned on its own
    const prefix = text.slice(0, first.at).replace(/(?:\s|[-/,:(]|\bin\b)+$/i, '').split(/,\s+and\s+/i).pop()!.trim();
    const names = new Set([prefix, ...prefix.split(/\s*\/\s*|\s+or\s+|\s*&\s*/i)].map(n => n.trim()));
    for (const n of names) if (n.length >= 3 && n.length <= 48 && !GENERIC.test(n)) vote(n, first.place.name);
  }
  // The raid rosters settle their own bosses, whatever a guide wrote
  for (const [boss, place] of raidBosses) if (PLACE_BY_NAME.has(place)) vote(boss, place, 1000);
  return [...votes]
    .map(([prefix, m]): [string, Place] => [prefix, PLACE_BY_NAME.get([...m].sort((a, b) => b[1] - a[1])[0][0])!])
    .sort((a, b) => b[0].length - a[0].length);
}

export function sourceSorter(corpus: { id: number; name: string; source: string | null }[], raidBosses: [string, string][] = []) {
  const prefixes = learnPrefixes(corpus.map(o => o.source).filter((s): s is string => !!s), raidBosses);
  const startsWith = (text: string, prefix: string) =>
    text.toLowerCase().startsWith(prefix) && !/[a-z']/i.test(text.charAt(prefix.length));

  const direct = (text: string | null, itemName: string): Sorted | null => {
    // "TBC" in these guides is to be confirmed, not the expansion
    if (!text || /^(?:-|drop|unknown(?: boss)?|to be found|tbd|tbc)$/i.test(text)) return null;
    if (CRAFTED.test(text)) {
      const prof = PROFESSIONS.find(p => new RegExp(`\\b${p}\\b`, 'i').test(text)) ?? (/\benchanters\b|^formula:/i.test(text) ? 'Enchanting' : null);
      return { group: craftGroup(prof), detail: text };
    }
    // A crafted item's source is its recipe, which shares the item's name ("Warbear Helm"), sometimes
    // with where the recipe is found ("Breastplate of Bloodthirst (Winterspring)")
    if (itemName.length >= 6 && text.toLowerCase().startsWith(itemName.toLowerCase())) return { group: craftGroup(null), detail: text, guessed: true };
    // Pix Xizzix in Stranglethorn Vale sells for Tarnished Undermine Real; the price is the detail
    if (PIX.test(text)) {
      const price = text.match(/(\d+)x?\s*(?:tarnished undermine real|currency|\))/i)?.[1];
      return { group: GROUPS.vendor, detail: price ? `${price} Tarnished Undermine Real` : null };
    }
    if (DARKMOON.test(text)) return { group: DARKMOON_GROUP, detail: text };
    if (PVP.test(text)) return { group: GROUPS.pvp, detail: text };
    if (REPUTATION.test(text)) return { group: GROUPS.reputation, detail: text };
    const known = prefixes.find(([prefix]) => startsWith(text, prefix));
    if (known) return { group: placeGroup(known[1]), detail: detailOf(text, known[1]) };
    let first: { at: number; place: Place } | null = null;
    for (const p of PLACES) {
      const at = text.search(p.re);
      if (at >= 0 && (!first || at < first.at)) first = { at, place: p };
    }
    if (first) return { group: placeGroup(first.place), detail: detailOf(text, first.place) };
    if (TIER_HALF.test(text)) return { group: TIER_HALF_GROUP, detail: text };
    if (WORLD.test(text)) return { group: GROUPS.world, detail: text };
    if (QUEST.test(text)) return { group: GROUPS.quest, detail: text };
    return null;
  };

  // What the other guides say about each item, for items whose own source says nothing usable
  const byItem = new Map<number, Map<string, { sorted: Sorted; n: number }>>();
  for (const o of corpus) {
    const s = direct(o.source, o.name);
    if (!s) continue;
    const m = byItem.get(o.id) ?? new Map();
    const e = m.get(s.group.key) ?? { sorted: s, n: 0 };
    e.n++;
    m.set(s.group.key, e);
    byItem.set(o.id, m);
  }

  return (id: number, itemName: string, text: string | null): Sorted => {
    const s = direct(text, itemName);
    const elsewhere = [...(byItem.get(id)?.values() ?? [])].sort((a, b) => b.n - a.n).map(e => e.sorted);
    if (!s) {
      const other = elsewhere[0];
      return other ? { ...other, guessed: true } : { group: GROUPS.other, detail: text };
    }
    // "Crafted" alone: another guide may say which profession
    if (s.group.key === 'crafted') {
      const prof = elsewhere.find(e => e.group.kind === 'crafted' && e.group.key !== 'crafted');
      if (prof) return { ...s, group: prof.group };
    }
    return s;
  };
}

export interface BySourceItem {
  id: number;
  name: string;
  icon: string | null;
  quality: string | null;
  rank: string | null;
  bis: boolean;
  worn: boolean;
  slots: string[]; // the guide's slot groups listing it: Head, Ring...
  detail: string | null; // the boss, quest, price...
}
export interface BySourceGroup extends SourceGroup {
  items: BySourceItem[]; // by detail, so a boss's items sit together; top picks first within each
  top: number;
  worn: number;
}
export type SourceSection = 'raids' | 'places' | 'rest';
export const sectionOf = (kind: SourceKind): SourceSection =>
  kind === 'raid' ? 'raids' : kind === 'dungeon' || kind === 'zone' ? 'places' : 'rest';
const SECTION_ORDER: SourceSection[] = ['raids', 'places', 'rest'];

/** One goat's guide, by source: raids, then dungeons and zones, then everything else; biggest first. */
export function groupBySource(guide: BisGuideGroup[], sort: ReturnType<typeof sourceSorter>): BySourceGroup[] {
  const groups = new Map<string, BySourceGroup>();
  const seen = new Map<number, BySourceItem & { order: number }>();
  let order = 0;
  for (const g of guide) {
    for (const o of g.options) {
      const had = seen.get(o.id);
      if (had) {
        // The same item listed under two slots (a one-hander for both hands): one entry, both slots
        if (!had.slots.includes(g.label)) had.slots.push(g.label);
        if (o.bis && !had.bis) Object.assign(had, { bis: true, rank: o.rank });
        continue;
      }
      const s = sort(o.id, o.name, o.source);
      const group = groups.get(s.group.key) ?? { ...s.group, items: [], top: 0, worn: 0 };
      // A detail that only repeats the group ("Quest" under Quests) or the item says nothing
      const detail = s.detail && !/^(?:quests?|quest reward|pvp)$/i.test(s.detail) && s.detail.toLowerCase() !== o.name.toLowerCase() ? s.detail : null;
      const item = {
        id: o.id, name: o.name, icon: o.icon, quality: o.quality, rank: o.rank, bis: o.bis,
        worn: !!o.worn, slots: [g.label], detail, order: order++,
      };
      group.items.push(item);
      groups.set(s.group.key, group);
      seen.set(o.id, item);
    }
  }
  for (const g of groups.values()) {
    g.top = g.items.filter(i => i.bis).length;
    g.worn = g.items.filter(i => i.worn).length;
    const at = (i: BySourceItem) => seen.get(i.id)!.order;
    g.items.sort((a, b) =>
      (a.detail ?? '~').toLowerCase().localeCompare((b.detail ?? '~').toLowerCase()) || Number(b.bis) - Number(a.bis) || at(a) - at(b));
    g.items = g.items.map(({ order: _, ...i }: BySourceItem & { order?: number }) => i);
  }
  return [...groups.values()].sort((a, b) =>
    SECTION_ORDER.indexOf(sectionOf(a.kind)) - SECTION_ORDER.indexOf(sectionOf(b.kind)) ||
    Number(a.kind === 'other') - Number(b.kind === 'other') ||
    b.items.length - a.items.length || b.top - a.top || a.name.localeCompare(b.name));
}

// Every guide the sync has fetched, and every goat's scored copy, as the corpus to learn from
interface BisFile {
  lists: Record<string, { groups: { picks: ListItem[]; alternatives?: ListItem[] }[] }>;
}
interface ListItem { ids: number[]; name: string; source: string | null }
const bisFile = Object.values(import.meta.glob<BisFile>('./generated/forever-bis.json', { eager: true, import: 'default' }))[0] ?? null;
const corpus = [
  ...Object.values(bisFile?.lists ?? {}).flatMap(l => l.groups.flatMap(g => [...g.picks, ...(g.alternatives ?? [])]))
    .map(o => ({ id: o.ids[0], name: o.name, source: o.source })),
  ...Object.values(foreverGear?.goats ?? {}).flatMap(g => g.bis?.guide ?? []).flatMap(g => g.options)
    .map(o => ({ id: o.id, name: o.name, source: o.source })),
];
const RAID_PLACE: Record<string, string> = { 'barrow-deeps': 'The Barrow Deeps', 'hyjal-summit': 'Hyjal Summit', 'onyxias-lair': "Onyxia's Lair" };
const sorter = sourceSorter(
  corpus,
  foreverRaids.flatMap(r => [...new Set([...r.roster, ...r.named, ...r.bosses.map(b => b.name)])].map((b): [string, string] => [b, RAID_PLACE[r.key]])),
);

export const guideBySource = (guide: BisGuideGroup[]) => groupBySource(guide, sorter);
