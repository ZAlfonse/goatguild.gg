// WoW: Forever roster + activity, written by scripts/update-site-data.mjs from the Blizzard API.
// Until the API keys are configured the file doesn't exist and `foreverRoster` is null.

export interface ForeverMember {
  name: string;
  slug?: string; // URL-safe name from the sync, e.g. "zet-blade"
  level: number | null;
  classId: number | null;
  rank: number | null;
  firstSeen: string; // YYYY-MM-DD
  lastLevelUp: string | null; // ISO timestamp
  lastLogin?: string | null; // ISO timestamp from the character profile
  faction?: 'ALLIANCE' | 'HORDE'; // from the character profile, for faction-specific BiS picks
}

// `approx`: the exact time is unknown; it happened between `after` (previous sync) and `at` (this sync).
type Timing = { at: string; approx?: boolean; after?: string };
export type ActivityEvent =
  | (Timing & { type: 'level'; name: string; classId: number | null; from: number; to: number })
  | (Timing & { type: 'joined'; name: string; classId: number | null; level: number | null })
  | { type: 'achievement'; at: string; name: string; classId: number | null; achievement: string }
  | (Timing & {
      type: 'gear';
      name: string;
      classId: number | null;
      item: { id: number; name: string; quality: string };
      set?: { name: string; equipped: number; total: number };
      bis?: { have: number; total: number; gold?: true }; // the piece is on their BiS list (have: slots on it now); gold if ranked BiS
    });

interface RosterFile {
  updatedAt: string;
  maxLevel: number;
  members: ForeverMember[];
  activity?: ActivityEvent[];
  explored?: { name: string; zone: string; at: string }[]; // every zone exploration, kept for good
  history?: Record<string, Record<string, number>>; // day -> name -> level
}

// Hand-confirmed level-cap names. Remove a name once Blizzard's generated snapshot catches up.
export const confirmedAtMax = new Set<string>([]);

// import.meta.glob returns {} instead of failing the build when the file is missing.
const files = import.meta.glob<RosterFile>('./generated/forever-roster.json', { eager: true, import: 'default' });
const file = Object.values(files)[0] ?? null;

// Blizzard playable class ids → our class keys (match the Tailwind class-* colors)
const CLASS_BY_ID: Record<number, string> = {
  1: 'warrior', 2: 'paladin', 3: 'hunter', 4: 'rogue', 5: 'priest',
  7: 'shaman', 8: 'mage', 9: 'warlock', 11: 'druid',
};
export const classKey = (id: number | null) => (id != null ? CLASS_BY_ID[id] ?? null : null);

export const classText: Record<string, string> = {
  warrior: 'text-class-warrior', paladin: 'text-class-paladin', hunter: 'text-class-hunter',
  rogue: 'text-class-rogue', priest: 'text-class-priest', shaman: 'text-class-shaman',
  mage: 'text-class-mage', warlock: 'text-class-warlock', druid: 'text-class-druid',
};
export const classBg: Record<string, string> = {
  warrior: 'bg-class-warrior', paladin: 'bg-class-paladin', hunter: 'bg-class-hunter',
  rogue: 'bg-class-rogue', priest: 'bg-class-priest', shaman: 'bg-class-shaman',
  mage: 'bg-class-mage', warlock: 'bg-class-warlock', druid: 'bg-class-druid',
};
/** Link to a goat's own page on /wow-forever. */
export const goatSlug = (m: { name: string; slug?: string }) =>
  m.slug || m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const goatHref = (m: { name: string; slug?: string }) => `/wow-forever/${goatSlug(m)}`;

/** When a goat reached its current level: the last level-up, or the day it first showed up if the sync
 *  has never seen it level (it has been at that level the whole time). Sorts earliest first. */
export const reachedLevelAt = (m: { lastLevelUp: string | null; firstSeen: string }) => m.lastLevelUp ?? m.firstSeen;

export const nameClass = (id: number | null) => classText[classKey(id) ?? ''] ?? 'text-gray-200';

/** "3h ago", "2d ago", relative to the build (the site rebuilds at least daily). */
export function timeAgo(iso: string, now = Date.now()) {
  const mins = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
  if (mins < 60) return mins <= 1 ? 'just now' : `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** "12:11–3:17 PM", or "Nov 21, 10:50 PM – 12:11 PM" across days (Eastern time). */
export function windowLabel(after: string, at: string) {
  const tz = 'America/New_York';
  const day = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: tz });
  const time = (d: string) => new Date(d).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz });
  const period = (d: string) => time(d).slice(-2);
  if (day(after) !== day(at)) return `${day(after)}, ${time(after)} – ${time(at)}`;
  const start = period(after) === period(at) ? time(after).slice(0, -3) : time(after);
  return `${start}–${time(at)}`;
}

export interface RosterRow extends ForeverMember {
  level: number;
  gainedThisWeek: number;
  trail: TrailDay[]; // levels gained per day this week, oldest first
}

export interface TrailDay {
  day: string; // YYYY-MM-DD of the snapshot
  gained: number;
}

export interface ClimbDay {
  day: string; // YYYY-MM-DD (UTC, the day of the snapshot)
  gained: number; // levels gained by the whole herd since the previous snapshot
  goats: number; // how many characters gained at least one level
  top: { name: string; classId: number | null; gained: number }[];
  reachedCap: string[]; // names that hit the level cap that day
  partial: boolean; // the day isn't over yet at the last sync
}

export interface RopeTeam {
  a: { name: string; classId: number | null };
  b: { name: string; classId: number | null };
  days: { day: string; a: number; b: number }[]; // every snapshot both goats appear in, oldest first
  sameDays: number; // snapshots where they were the exact same level
  gained: number; // levels each has climbed since the first shared snapshot (the higher of the two)
}

/** Pairs whose levels stayed within one of each other on every daily snapshot (5+ snapshots, 3+ levels
 *  climbed). Each goat appears in at most one pair, picked by most same-level days. Says nothing about
 *  whether they actually group; it only reads the numbers. */
function ropeTeams(f: RosterFile): RopeTeam[] {
  const history = f.history ?? {};
  const days = Object.keys(history).sort();
  const classOf = new Map(f.members.map(m => [m.name, m.classId]));
  const names = f.members.filter(m => m.level != null).map(m => m.name);
  const pairs: RopeTeam[] = [];
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const [a, b] = [names[i], names[j]];
      const shared = days
        .filter(d => history[d][a] != null && history[d][b] != null)
        .map(d => ({ day: d, a: history[d][a], b: history[d][b] }));
      if (shared.length < 5 || shared.some(d => Math.abs(d.a - d.b) > 1)) continue;
      const first = shared[0];
      const last = shared[shared.length - 1];
      const gained = Math.max(last.a - first.a, last.b - first.b);
      if (gained < 3) continue;
      pairs.push({
        a: { name: a, classId: classOf.get(a) ?? null },
        b: { name: b, classId: classOf.get(b) ?? null },
        days: shared,
        sameDays: shared.filter(d => d.a === d.b).length,
        gained,
      });
    }
  }
  pairs.sort((x, y) => y.sameDays - x.sameDays || y.gained - x.gained || x.a.name.localeCompare(y.a.name));
  const used = new Set<string>();
  return pairs.filter(p => {
    if (used.has(p.a.name) || used.has(p.b.name)) return false;
    used.add(p.a.name);
    used.add(p.b.name);
    return true;
  }).slice(0, 4);
}

export interface SummitArrival {
  name: string;
  classId: number | null;
  at: string | null; // ISO time of the sync that saw the level-up to the cap (null when unknown)
  after?: string; // previous sync, when the exact time is unknown
  day: string | null; // YYYY-MM-DD snapshot day, when the arrival predates the activity feed
  sort: string; // goats that arrived in the same sync share this
}

/** Everyone at the cap, in the order they arrived. Uses the activity feed (level-ups to the cap) first,
 *  then the daily snapshots, then the goat's last level-up, and puts anyone with no recorded arrival last. */
function summitArrivals(f: RosterFile, members: RosterRow[], daily: ClimbDay[]): SummitArrival[] {
  const atCap = new Map(members.filter(m => m.level >= f.maxLevel).map(m => [m.name, m]));
  const out: SummitArrival[] = [];
  const seen = (name: string) => out.some(x => x.name === name);
  for (const e of f.activity ?? []) {
    if (e.type !== 'level' || e.to < f.maxLevel || !atCap.has(e.name) || seen(e.name)) continue;
    out.push({ name: e.name, classId: e.classId, at: e.at, after: e.approx ? e.after : undefined, day: null, sort: e.at });
  }
  for (const d of daily) {
    for (const name of d.reachedCap) {
      if (!atCap.has(name) || seen(name)) continue;
      out.push({ name, classId: atCap.get(name)!.classId, at: null, day: d.day, sort: d.day + 'T23:59:59Z' });
    }
  }
  for (const m of atCap.values()) {
    if (seen(m.name)) continue;
    // Arrived before the feed and the first snapshot: a goat at the cap's last level-up is the one to it
    if (m.lastLevelUp) out.push({ name: m.name, classId: m.classId, at: m.lastLevelUp, day: null, sort: m.lastLevelUp });
    else out.push({ name: m.name, classId: m.classId, at: null, day: null, sort: '9999' });
  }
  return out.sort((a, b) => a.sort.localeCompare(b.sort) || a.name.localeCompare(b.name));
}

/** Levels gained per day, from consecutive daily snapshots in `history`. Newest last. */
function dailyClimb(f: RosterFile): ClimbDay[] {
  const history = f.history ?? {};
  const days = Object.keys(history).sort();
  const classOf = new Map(f.members.map(m => [m.name, m.classId]));
  const today = f.updatedAt.slice(0, 10);
  return days.slice(1).map((day, i) => {
    const prev = history[days[i]];
    const gains = Object.entries(history[day])
      .map(([name, level]) => ({ name, classId: classOf.get(name) ?? null, gained: level - (prev[name] ?? level) }))
      .filter(g => g.gained > 0)
      .sort((a, b) => b.gained - a.gained || a.name.localeCompare(b.name));
    return {
      day,
      gained: gains.reduce((s, g) => s + g.gained, 0),
      goats: gains.length,
      top: gains.slice(0, 3),
      reachedCap: Object.entries(history[day])
        .filter(([name, level]) => level >= f.maxLevel && (prev[name] ?? 0) < f.maxLevel)
        .map(([name]) => name),
      partial: day === today,
    };
  });
}

export interface HeadcountDay {
  day: string; // YYYY-MM-DD snapshot
  count: number; // characters in that snapshot
  joined: string[]; // names that first appear in this snapshot (empty for the first one)
  left: string[]; // names in the previous snapshot that are missing from this one
}

export interface Newcomer {
  name: string;
  classId: number | null;
  firstSeen: string; // YYYY-MM-DD
  joinedAt: number | null; // level when they joined (joined event, else first snapshot)
  level: number;
}

/** Roster size per daily snapshot, with who joined or left each day. */
function headcount(f: RosterFile): HeadcountDay[] {
  const history = f.history ?? {};
  const days = Object.keys(history).sort();
  return days.map((day, i) => {
    const now = Object.keys(history[day]);
    const prev = i > 0 ? Object.keys(history[days[i - 1]]) : null;
    return {
      day,
      count: now.length,
      joined: prev ? now.filter(n => !prev.includes(n)).sort() : [],
      left: prev ? prev.filter(n => !now.includes(n)).sort() : [],
    };
  });
}

/** Everyone who joined after the first snapshot, newest first. */
function newcomers(f: RosterFile, members: RosterRow[]): Newcomer[] {
  const history = f.history ?? {};
  const days = Object.keys(history).sort();
  const first = days[0];
  if (!first) return [];
  const joinedLevel = new Map<string, number | null>();
  for (const e of f.activity ?? []) {
    if (e.type === 'joined' && !joinedLevel.has(e.name)) joinedLevel.set(e.name, e.level);
  }
  const firstSnapshot = (name: string) => {
    const d = days.find(d => history[d][name] != null);
    return d ? history[d][name] : null;
  };
  return members
    .filter(m => m.firstSeen > first)
    .map(m => ({
      name: m.name,
      classId: m.classId,
      firstSeen: m.firstSeen,
      joinedAt: joinedLevel.get(m.name) ?? firstSnapshot(m.name),
      level: m.level,
    }))
    .sort((a, b) => b.firstSeen.localeCompare(a.firstSeen) || a.name.localeCompare(b.name));
}

/** "Field notes": zones explored, and other achievements, grouped by name. Each group lists who
 *  earned it and when, oldest first. Zones come from `explored`, the permanent list the sync keeps,
 *  when it exists (`complete`); before the first sync that fills it, they come from the activity feed
 *  like the rest. The feed is a rolling window, so `since` is its oldest event, not the start of the game. */
export interface FieldNote {
  title: string;
  latest: string; // ISO timestamp of the newest entry
  by: { name: string; classId: number | null; at: string }[];
}
const NOT_ZONES = new Set(['Azeroth', 'Kalimdor', 'Eastern Kingdoms']);

/** Characters that share a Battle.net account, inferred from exploration. Explore achievements are
 *  account-wide, so every character on an account gets each one at the same moment. Two characters are
 *  linked when they share at least two zones, every shared zone is within two minutes, and one's zones
 *  are a subset of the other's (alts lag a sync behind at most). Goats exploring together in a group
 *  match on a few zones but not all, so they stay apart. Returns each character's account
 *  representative: the highest level, then the most recently online. */
function accountsFromExplored(f: RosterFile): Map<string, string> {
  const zonesOf = new Map<string, Map<string, number>>();
  for (const e of f.explored ?? []) {
    const m = zonesOf.get(e.name) ?? new Map<string, number>();
    m.set(e.zone, Date.parse(e.at));
    zonesOf.set(e.name, m);
  }
  const names = [...zonesOf.keys()];
  const parent = new Map(names.map(n => [n, n]));
  const root = (n: string): string => (parent.get(n) === n ? n : root(parent.get(n)!));
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const [a, b] = [zonesOf.get(names[i])!, zonesOf.get(names[j])!];
      const [small, big] = a.size <= b.size ? [a, b] : [b, a];
      const shared = [...small].filter(([z]) => big.has(z));
      const linked = shared.length >= 2 && shared.length === small.size
        && shared.every(([z, t]) => Math.abs(big.get(z)! - t) <= 120e3);
      if (linked) parent.set(root(names[i]), root(names[j]));
    }
  }
  const member = new Map(f.members.map(m => [m.name, m]));
  const better = (a: string, b: string) => {
    const [ma, mb] = [member.get(a), member.get(b)];
    const d = (mb?.level ?? 0) - (ma?.level ?? 0) || (mb?.lastLogin ?? '').localeCompare(ma?.lastLogin ?? '');
    return d > 0 ? b : a;
  };
  const rep = new Map<string, string>();
  for (const n of names) rep.set(root(n), rep.has(root(n)) ? better(rep.get(root(n))!, n) : n);
  return new Map(names.map(n => [n, rep.get(root(n))!]));
}

function fieldNotes(f: RosterFile) {
  const events = f.activity ?? [];
  const complete = Array.isArray(f.explored);
  const classOf = new Map(f.members.map(m => [m.name, m.classId]));
  const zones = new Map<string, FieldNote>();
  const badges = new Map<string, FieldNote>();
  const add = (map: Map<string, FieldNote>, title: string, by: FieldNote['by'][number]) => {
    const note = map.get(title) ?? { title, latest: by.at, by: [] };
    note.by.push(by);
    if (by.at > note.latest) note.latest = by.at;
    map.set(title, note);
  };
  for (const e of complete ? f.explored! : []) add(zones, e.zone, { name: e.name, classId: classOf.get(e.name) ?? null, at: e.at });
  for (const e of [...events].reverse()) {
    if (e.type !== 'achievement') continue;
    const zone = /^Explore (.+)$/.exec(e.achievement)?.[1];
    const isZone = zone != null && !NOT_ZONES.has(zone);
    if (isZone && complete) continue;
    add(isZone ? zones : badges, isZone ? zone : e.achievement, { name: e.name, classId: e.classId, at: e.at });
  }
  // One entry per account in each zone: the account's representative, dated by its earliest character
  const account = accountsFromExplored(f);
  for (const z of zones.values()) {
    const first = new Map<string, FieldNote['by'][number]>();
    for (const b of z.by) {
      const rep = account.get(b.name) ?? b.name;
      const seen = first.get(rep);
      if (!seen || b.at < seen.at) first.set(rep, { name: rep, classId: classOf.get(rep) ?? b.classId, at: b.at });
    }
    z.by = [...first.values()].sort((a, b) => a.at.localeCompare(b.at));
  }
  const newestFirst = (a: FieldNote, b: FieldNote) => b.latest.localeCompare(a.latest);
  const since = events.reduce<string | null>((min, e) => (min == null || e.at < min ? e.at : min), null);
  return { since, complete, zones: [...zones.values()].sort(newestFirst), badges: [...badges.values()].sort(newestFirst) };
}

function build(f: RosterFile) {
  const maxLevel = f.maxLevel;
  const history = f.history ?? {};
  const days = Object.keys(history).sort();
  // Compare against the oldest snapshot within the last 7 days.
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const baseDay = days.find(d => d >= weekAgo) ?? days[0];
  const base = baseDay ? history[baseDay] : {};
  // Day-over-day steps since the base snapshot, for each goat's weekly trail.
  const trailDays = baseDay ? days.slice(days.indexOf(baseDay)) : [];
  const trailOf = (name: string): TrailDay[] =>
    trailDays.slice(1).map((day, i) => {
      const before = history[trailDays[i]][name];
      const after = history[day][name];
      // Goats missing from the base snapshot count as +0 this week, matching gainedThisWeek.
      const counted = base[name] != null && before != null && after != null;
      return { day, gained: counted ? Math.max(0, after - before) : 0 };
    });

  const members: RosterRow[] = f.members
    .filter((m): m is ForeverMember & { level: number } => m.level != null)
    .map(m => {
      const level = confirmedAtMax.has(m.name) ? maxLevel : m.level;
      return { ...m, level, gainedThisWeek: Math.max(0, level - (base[m.name] ?? level)), trail: trailOf(m.name) };
    })
    // Same level: whoever got there first ranks higher
    .sort((a, b) => b.level - a.level || reachedLevelAt(a).localeCompare(reachedLevelAt(b)) || a.name.localeCompare(b.name));

  const daily = dailyClimb(f);

  return {
    updatedAt: f.updatedAt,
    maxLevel,
    members,
    total: members.length,
    atMax: members.filter(m => m.level >= maxLevel).length,
    averageLevel: members.length ? Math.round(members.reduce((s, m) => s + m.level, 0) / members.length) : 0,
    levelsThisWeek: members.reduce((s, m) => s + m.gainedThisWeek, 0),
    // Biggest single-day gain by anyone this week, so every trail shares one scale.
    trailMax: Math.max(1, ...members.flatMap(m => m.trail.map(t => t.gained))),
    climbers: members.filter(m => m.gainedThisWeek > 0).sort((a, b) => b.gainedThisWeek - a.gainedThisWeek).slice(0, 5),
    activity: (f.activity ?? []).slice(0, 50),
    daily,
    summit: summitArrivals(f, members, daily),
    ropeTeams: ropeTeams(f),
    headcount: headcount(f),
    newcomers: newcomers(f, members),
    fieldNotes: fieldNotes(f),
    // Raw, uncut data for the per-goat pages
    history,
    allActivity: f.activity ?? [],
    explored: f.explored ?? [],
  };
}

export const foreverRoster = file && file.members?.some(m => m.level != null) ? build(file) : null;
export type ForeverRoster = NonNullable<typeof foreverRoster>;

/** A goat's page by name, using the synced slug when the goat is on the roster. */
export const hrefFor = (name: string) => goatHref(foreverRoster?.members.find(m => m.name === name) ?? { name });

/** Eastern-time day (YYYY-MM-DD) of an ISO timestamp, the guild's calendar. */
export const etDay = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });

/** The pasture: every goat whose character logged in on the day of the last sync (Eastern time). */
export const pastureGoats = (): RosterRow[] => {
  if (!foreverRoster) return [];
  const today = etDay(foreverRoster.updatedAt);
  return foreverRoster.members.filter(m => m.lastLogin && etDay(m.lastLogin) === today);
};
