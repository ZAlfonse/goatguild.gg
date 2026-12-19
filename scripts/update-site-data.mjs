#!/usr/bin/env node
// Daily site updater. Pulls public data and writes JSON into src/data/generated/.
//
//   1. Raider.io guild progression -> raider.json, plus a news post for every new boss kill
//   2. Blizzard blue-post tracker   -> blue-posts.json (filtered, deduped)
//   3. WoW: Forever roster levels   -> forever-roster.json, plus a news post when someone hits max level
//      and gear for goats at 50+ -> forever-gear.json (item levels and icons from Wowhead)
//   4. BiS lists per spec             -> forever-bis.json (weekly, from Wowhead's BiS guides)
//      (only runs when BLIZZARD_CLIENT_ID / BLIZZARD_CLIENT_SECRET are set)
//
// Each source is independent: if one fails, the others still update and the old JSON is kept.
// Run locally with:  node scripts/update-site-data.mjs

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/data/generated');
const UA = 'goatguild.gg-site-updater/1.0';
const CURATOR_NAME = 'Billidan Stormrage';

const GUILD = { region: 'us', realm: 'mal-ganis', name: 'Goat Guild', display: 'Goat Guild' };
const RAIDER_EXPANSIONS = [10, 11]; // TWW, Midnight. Add the next id when a new expansion launches.
const MAX_AUTO_NEWS = 40;
// Raider.io's names for combined tiers are cryptic; override them here.
const RAID_NAME_OVERRIDES = { 'tier-mn-1': 'Midnight Season 1 (Voidspire / Dreamrift / Quel\'Danas)' };
const MAX_BLUE_POSTS = 15;

const FOREVER = {
  clientId: process.env.BLIZZARD_CLIENT_ID,
  clientSecret: process.env.BLIZZARD_CLIENT_SECRET,
  // Forever has no realms: guilds are looked up by slug alone and characters are "First Last".
  // This API is community-documented, not official yet, so the namespace is overridable.
  guild: process.env.FOREVER_GUILD_SLUG || 'goat-guild',
  namespace: process.env.FOREVER_NAMESPACE || 'profile-forever-us',
  maxLevel: Number(process.env.FOREVER_MAX_LEVEL || 60),
  // Gear and BiS are read from this level up. Only goats at maxLevel count for the herd-wide
  // gear views and the raid team; the rest just get it on their own page.
  gearMinLevel: Number(process.env.FOREVER_GEAR_MIN_LEVEL || 50),
};

// ---------- helpers ----------

async function getJson(url, opts = {}) {
  const res = await fetch(url, { ...opts, headers: { 'User-Agent': UA, ...(opts.headers || {}) } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

async function getText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(join(OUT, file), 'utf8'));
  } catch {
    return fallback;
  }
}

async function writeJson(file, data) {
  await writeFile(join(OUT, file), JSON.stringify(data, null, 2) + '\n');
}

// Run fn over items with at most `limit` requests in flight.
async function mapLimit(items, limit, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}

// Guild runs on Eastern time, so a Tuesday-night kill is dated Tuesday, not Wednesday UTC.
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });

function decodeEntities(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function stripHtml(html) {
  return decodeEntities(decodeEntities(html).replace(/<[^>]+>/g, ' '))
    .replace(/View Full Article/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(s, n) {
  if (s.length <= n) return s;
  return s.slice(0, s.lastIndexOf(' ', n)).replace(/[,.;:]$/, '') + '…';
}

function parseRss(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const tag = (t) => {
      const m = item.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`));
      return m ? m[1] : '';
    };
    return {
      title: decodeEntities(tag('title')).trim(),
      link: decodeEntities(tag('link')).trim(),
      date: new Date(tag('pubDate')).toISOString(),
      description: tag('description'),
    };
  });
}

// ---------- 1. Raider.io progression ----------

const DIFFS = ['normal', 'heroic', 'mythic'];
const DIFF_LABEL = { normal: 'Normal', heroic: 'Heroic', mythic: 'Mythic' };

async function updateRaider(newPosts) {
  const q = new URLSearchParams({
    region: GUILD.region,
    realm: GUILD.realm,
    name: GUILD.name,
    fields: 'raid_progression,raid_rankings',
  });
  const profile = await getJson(`https://raider.io/api/v1/guilds/profile?${q}`);

  const raidNames = {};
  for (const exp of RAIDER_EXPANSIONS) {
    try {
      const data = await getJson(`https://raider.io/api/v1/raiding/static-data?expansion_id=${exp}`);
      for (const r of data.raids) raidNames[r.slug] = r.name;
    } catch (e) {
      console.warn(`  static-data for expansion ${exp} failed: ${e.message}`);
    }
  }

  const prev = await readJson('raider.json', null);
  const raids = {};
  for (const [slug, p] of Object.entries(profile.raid_progression)) {
    raids[slug] = {
      name: RAID_NAME_OVERRIDES[slug] || raidNames[slug] || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      totalBosses: p.total_bosses,
      summary: p.summary,
      killed: { normal: p.normal_bosses_killed, heroic: p.heroic_bosses_killed, mythic: p.mythic_bosses_killed },
      rankings: profile.raid_rankings?.[slug] ?? null,
    };
  }

  // Only diff against a previous snapshot. The first run just records a baseline so it
  // doesn't flood the news feed with every kill the guild has ever made.
  if (prev?.raids) {
    for (const [slug, raid] of Object.entries(raids)) {
      const before = prev.raids[slug]?.killed ?? { normal: 0, heroic: 0, mythic: 0 };
      // Report the highest difficulty that moved, so one night's clear makes one post, not three.
      const moved = DIFFS.filter((d) => raid.killed[d] > before[d]);
      if (!moved.length) continue;
      const diff = moved[moved.length - 1];
      const gained = raid.killed[diff] - before[diff];
      const cleared = raid.killed[diff] === raid.totalBosses;
      const rank = raid.rankings?.[diff]?.realm;

      // Copy follows the voice guide in CLAUDE.md: plain, no exclamation marks, no emoji.
      const title = cleared
        ? diff === 'heroic'
          ? `Ahead of the Curve: ${raid.name}`
          : diff === 'mythic'
            ? `Cutting Edge: ${raid.name}`
            : `${raid.name} ${DIFF_LABEL[diff]} cleared`
        : `${gained} new ${DIFF_LABEL[diff]} boss${gained > 1 ? 'es' : ''} down in ${raid.name}`;
      const summary =
        `The goats are now ${raid.killed[diff]}/${raid.totalBosses} ${DIFF_LABEL[diff]} in ${raid.name}` +
        (rank ? `, #${rank} on Mal'Ganis.` : '.');

      newPosts.push({
        id: `kill-${slug}-${diff}-${raid.killed[diff]}`,
        title,
        date: today(),
        author: CURATOR_NAME,
        category: 'raid',
        summary,
        url: profile.profile_url,
        auto: true,
      });
    }
  } else {
    console.log('  no previous snapshot, recording baseline (no kill posts this run)');
  }

  await writeJson('raider.json', {
    updatedAt: new Date().toISOString(),
    profileUrl: profile.profile_url,
    lastCrawledAt: profile.last_crawled_at,
    raids,
  });
  console.log(`  ${Object.keys(raids).length} raids recorded`);
}

// ---------- 2. Blue posts ----------

const BLUE_FEED = 'https://us.forums.blizzard.com/en/wow/groups/blizzard-tracker/posts.rss';
// Marketing and shop posts nobody in guild chat cares about.
const BLUE_EXCLUDE = /pre-?purchase|last call|shop|sale\b|savings|bundle|twitch drops|mcdonald|d&d|trading post/i;
// Topics where Blizzard keeps appending replies (hotfix threads). Every other topic only counts
// when Blizzard started it (post #1), which drops blue replies buried in player complaint threads.
const BLUE_LIVE_THREADS = /hotfix|known issues|tuning/i;

// Which game a blue post is about. The title and text usually say "Forever" when it is. A reply in a
// live thread (e.g. "Class Tuning Incoming") often doesn't, so for those the topic's first post decides,
// read once per topic and remembered in `firstPost`.
const isForever = (text) => /forever/i.test(text);
async function blueGame(topicId, postNum, item, existing) {
  if (isForever(item.title + item.description)) return { game: 'forever' };
  if (postNum === '1') return { game: 'retail' };
  if (existing?.firstPost) return { game: existing.firstPost, firstPost: existing.firstPost };
  try {
    const first = await getJson(`https://us.forums.blizzard.com/en/wow/posts/by_number/${topicId}/1.json`);
    const game = isForever(first.cooked ?? '') ? 'forever' : 'retail';
    return { game, firstPost: game };
  } catch (e) {
    // Unread this time (the forums rate-limit): keep the last answer and try again on the next reply
    console.warn(`  couldn't read the first post of topic ${topicId}: ${e.message}`);
    return { game: existing?.game ?? 'retail' };
  }
}

async function updateBluePosts() {
  const items = parseRss(await getText(BLUE_FEED));
  const prev = await readJson('blue-posts.json', { posts: [] });

  const byTopic = new Map(prev.posts.map((p) => [p.topicId, p]));
  for (const it of items) {
    const m = it.link.match(/\/t\/[^/]+\/(\d+)\/(\d+)/);
    if (!m) continue;
    const [, topicId, postNum] = m;
    if (BLUE_EXCLUDE.test(it.title)) continue;
    if (postNum !== '1' && !BLUE_LIVE_THREADS.test(it.title)) continue;

    const existing = byTopic.get(topicId);
    if (existing && existing.date >= it.date) continue;
    byTopic.set(topicId, {
      topicId,
      title: it.title,
      date: it.date,
      url: it.link.replace(/\/\d+$/, postNum === '1' ? '' : `/${postNum}`),
      summary: truncate(stripHtml(it.description), 220),
      ...(await blueGame(topicId, postNum, it, existing)),
    });
  }

  // Blizzard sometimes posts the same announcement twice under different topic ids.
  const seenTitles = new Set();
  const posts = [...byTopic.values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((p) => {
      const key = p.title.toLowerCase();
      if (seenTitles.has(key)) return false;
      seenTitles.add(key);
      return true;
    })
    .slice(0, MAX_BLUE_POSTS);

  await writeJson('blue-posts.json', { updatedAt: new Date().toISOString(), source: BLUE_FEED, posts });
  console.log(`  ${posts.length} blue posts kept`);
}

// ---------- 3. WoW: Forever roster (optional) ----------

async function updateForever(newPosts) {
  const { clientId, clientSecret, guild, namespace, maxLevel, gearMinLevel } = FOREVER;
  if (!clientId || !clientSecret) {
    console.log('  skipped (set BLIZZARD_CLIENT_ID and BLIZZARD_CLIENT_SECRET to enable)');
    return;
  }

  const token = await getJson('https://oauth.battle.net/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  const auth = { headers: { Authorization: `Bearer ${token.access_token}` } };
  const api = (path) => getJson(`https://us.api.blizzard.com${path}?namespace=${namespace}&locale=en_US`, auth);
  const roster = await api(`/data/wow/guild/${guild}/roster`);

  const now = new Date().toISOString();
  const day = today();
  const current = roster.members.map((m) => {
    const c = m.character ?? m;
    return {
      name: [c.name, c.surname].filter(Boolean).join(' '), // "First Last" is unique per region
      slug: c.slug ?? [c.name, c.surname].filter(Boolean).join('-').toLowerCase(),
      level: c.level ?? null,
      classId: c.playable_class?.id ?? null,
      rank: m.rank ?? null,
      lastLogin: null,
    };
  });
  if (current.length && current.every((m) => m.level == null)) {
    // The unofficial API's field names may differ; log one raw member so we can adjust.
    console.warn('  roster has no level field; sample member:', JSON.stringify(roster.members[0]).slice(0, 500));
  }

  // The roster has no timestamps, but each character profile has last_login_timestamp. A level-up
  // between two syncs happened in the session ending then, so it dates level-ups far better than
  // the sync time does (and gives the roster a "last seen" column).
  // Forever's API only exposes characters from level 10 up, so lower ones would just 404.
  let profileFailures = 0;
  await mapLimit(current.filter((m) => (m.level ?? 0) >= 10), 8, async (m) => {
    try {
      const profile = await api(`/profile/wow/character/${encodeURIComponent(m.slug)}`);
      if (profile.last_login_timestamp) m.lastLogin = new Date(profile.last_login_timestamp).toISOString();
      if (profile.faction?.type) m.faction = profile.faction.type; // ALLIANCE or HORDE, for faction-specific BiS
    } catch {
      profileFailures++;
    }
  });
  if (profileFailures) console.warn(`  ${profileFailures} character profile(s) failed to load`);

  const prev = await readJson('forever-roster.json', null);
  const prevByName = new Map((prev?.members ?? []).map((m) => [m.name, m]));
  const isBaseline = !prev?.members;
  const since = prev?.updatedAt ?? null;
  const activity = prev?.activity ?? [];
  const fresh = [];

  // When something happened since the last sync. last_login_timestamp is set at login, so it only
  // dates the event if the session started inside the window. Otherwise all we know is the window
  // itself: approx, between `after` (last sync) and `at` (this sync).
  const when = (m) =>
    m.lastLogin && since && m.lastLogin > since && m.lastLogin <= now
      ? { at: m.lastLogin }
      : { at: now, approx: true, ...(since ? { after: since } : {}) };

  const members = current.map((m) => {
    const before = prevByName.get(m.name);
    const out = {
      ...m,
      firstSeen: before?.firstSeen ?? day,
      lastLevelUp: before?.lastLevelUp ?? null,
    };
    if (!isBaseline) {
      if (!before) {
        fresh.push({ type: 'joined', ...when(m), name: m.name, classId: m.classId, level: m.level });
      } else if (m.level != null && before.level != null && m.level > before.level) {
        const t = when(m);
        out.lastLevelUp = t.at;
        fresh.push({ type: 'level', ...t, name: m.name, classId: m.classId, from: before.level, to: m.level });
      }
    }
    return out;
  });

  // Zone explorations ("Explore <Zone>") are kept for good in `explored`, separate from the activity
  // feed, which is capped at 200 events and mostly level-ups. The first sync without `explored` reads
  // every member's full achievement list to fill it; after that, the same fetch that finds new
  // achievements tops it up. Continent and world metas ("Explore Kalimdor") aren't zones.
  const NOT_ZONES = new Set(['Azeroth', 'Kalimdor', 'Eastern Kingdoms']);
  const explored = new Map((prev?.explored ?? []).map((e) => [`${e.name}|${e.zone}`, e]));
  const backfill = !prev?.explored;
  const recordExplore = (m, a) => {
    const zone = /^Explore (.+)$/.exec(a.achievement?.name ?? '')?.[1];
    if (!zone || NOT_ZONES.has(zone) || !a.completed_timestamp) return;
    const key = `${m.name}|${zone}`;
    if (!explored.has(key)) explored.set(key, { name: m.name, zone, at: new Date(a.completed_timestamp).toISOString() });
  };

  // Achievements carry exact completion times. Only check characters who logged in since the last
  // sync, plus everyone level 10 and up (the API's floor) on the one-time explorations backfill.
  const played = !isBaseline && since ? members.filter((m) => m.lastLogin && m.lastLogin > since && prevByName.has(m.name)) : [];
  const playedNames = new Set(played.map((m) => m.name));
  const toFetch = backfill ? members.filter((m) => (m.level ?? 0) >= 10) : played;
  const sinceMs = since ? new Date(since).getTime() : Infinity;
  let achievementCount = 0;
  let achievementFailures = 0;
  await mapLimit(toFetch, 8, async (m) => {
    try {
      const data = await api(`/profile/wow/character/${encodeURIComponent(m.slug)}/achievements`);
      for (const a of data.achievements ?? []) {
        recordExplore(m, a);
        if (!playedNames.has(m.name)) continue;
        if (!a.completed_timestamp || a.completed_timestamp <= sinceMs || !a.achievement?.name) continue;
        fresh.push({
          type: 'achievement',
          at: new Date(a.completed_timestamp).toISOString(),
          name: m.name,
          classId: m.classId,
          achievement: a.achievement.name,
        });
        achievementCount++;
      }
    } catch {
      // A missing achievements page shouldn't block the rest of the sync.
      achievementFailures++;
    }
  });
  if (played.length) console.log(`  ${played.length} character(s) played since last sync, ${achievementCount} achievement(s)`);
  if (backfill) console.log(`  explorations backfill: read ${toFetch.length - achievementFailures} of ${toFetch.length} achievement lists`);
  else if (achievementFailures) console.warn(`  ${achievementFailures} achievement list(s) failed to load`);
  if (isBaseline) console.log('  no previous roster, recording baseline (no activity or ding posts this run)');

  try {
    await updateGear({ api, members, fresh, newPosts, now, day, maxLevel, gearMinLevel });
  } catch (e) {
    // Gear is extra: a failure here shouldn't lose the roster update.
    console.warn(`  gear sync failed: ${e.message}`);
  }

  try {
    await updateRaids({ api, members, newPosts, now, day, maxLevel });
  } catch (e) {
    console.warn(`  raid sync failed: ${e.message}`);
  }

  // Daily level snapshots (last 31 days) power "levels gained this week".
  const history = { ...(prev?.history ?? {}) };
  history[day] = Object.fromEntries(members.filter((m) => m.level != null).map((m) => [m.name, m.level]));
  for (const d of Object.keys(history).sort().slice(0, -31)) delete history[d];

  const currentNames = new Set(members.map((m) => m.name));
  const dinged = fresh.filter((e) => e.type === 'level' && e.to >= maxLevel && e.from < maxLevel);
  if (dinged.length) {
    const names = dinged.map((e) => e.name);
    const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
    const total = members.filter((m) => m.level >= maxLevel).length;
    newPosts.push({
      id: `forever-ding-${day}-${names.join('-').toLowerCase().replace(/[^a-z0-9-]/g, '')}`,
      title: `${list} reached level ${maxLevel}`,
      date: day,
      author: CURATOR_NAME,
      category: 'milestone',
      summary: total === 1 ? `The first goat at the level cap in WoW: Forever.` : `That's ${total} goats at the level cap in WoW: Forever.`,
      auto: true,
    });
  }

  await writeJson('forever-roster.json', {
    updatedAt: now,
    maxLevel,
    members,
    activity: [...fresh, ...activity].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 200),
    // Oldest first; goats who have left the guild drop off
    explored: [...explored.values()].filter((e) => currentNames.has(e.name)).sort((a, b) => a.at.localeCompare(b.at) || a.name.localeCompare(b.name)),
    history,
  });
  console.log(
    `  ${members.length} members, ${members.filter((m) => m.level >= maxLevel).length} at max level, ${fresh.length} new activity event(s)`,
  );
}

// ---------- 3c. WoW: Forever raid progress ----------
//
// forever-raids.json holds, per raid, every boss a goat has killed: its name, the guild's first kill,
// and who has it. Forever's journal API is empty, so boss names only appear once someone kills them.
// Sources, read for goats at the cap:
// - /profile/.../achievements/statistics: the "Boss Kills" statistics, "Onyxia kills (Onyxia's Lair)"
//   and so on, with a count and when it last changed. This is where Forever records raid kills.
// - /profile/.../encounters/raids: retail's encounter list (expansions -> instances -> modes ->
//   progress.encounters). Empty on Forever so far (Dec 2026); kept in case it starts filling in.
// Both give the goat's latest kill, so a first kill is dated by the earliest one seen on the sync that
// first finds it.

const FOREVER_RAIDS_OPEN = '2026-12-09T23:00:00Z';
const FOREVER_RAIDS = { 'barrow-deeps': 'Barrow Deeps', 'hyjal-summit': 'Hyjal Summit', 'onyxias-lair': "Onyxia's Lair" };
const raidKey = (name) => {
  const k = String(name ?? '').replace(/^the\s+/i, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return k in FOREVER_RAIDS ? k : null;
};

const BARROW_HINT = /barrow|chillhowl|tangleclaw|dreadspinner|well of sorrow|amethrax|songwood|ravus|darlissa|darkhallow/i;

async function updateRaids({ api, members, newPosts, now, day, maxLevel }) {
  if (now < FOREVER_RAIDS_OPEN) return;
  const prev = await readJson('forever-raids.json', null);
  const raids = Object.fromEntries(
    Object.entries(FOREVER_RAIDS).map(([k, name]) => [k, { name, bosses: [...(prev?.raids?.[k]?.bosses ?? [])] }]),
  );

  const atCap = members.filter((m) => (m.level ?? 0) >= maxLevel);
  const kills = []; // { raid, id, name, goat, count, at }
  const read = new Set(); // goats whose encounters loaded this sync
  let failures = 0;
  let sampled = false;
  let bdLogged = false;
  await mapLimit(atCap, 4, async (m) => {
    try {
      const path = `/profile/wow/character/${encodeURIComponent(m.slug)}`;
      const [stats, data] = await Promise.all([api(`${path}/achievements/statistics`), api(`${path}/encounters/raids`).catch(() => ({}))]);
      read.add(m.name);
      // "Boss Kills" statistics: "<boss> kills (<instance>)"
      const statList = (c) => [...(c.statistics ?? []), ...(c.sub_categories ?? []).flatMap(statList)];
      const allStats = (stats.categories ?? []).flatMap(statList);
      // Barrow Deeps kills don't match the pattern below; log what Forever calls them, once per sync.
      const bd = allStats.filter((st) => BARROW_HINT.test(st.name ?? '') && st.quantity > 0);
      if (bd.length && !bdLogged) {
        bdLogged = true;
        console.log(`  barrow deeps stats for ${m.name}:`, JSON.stringify(bd.map((st) => [st.name, st.quantity])));
      }
      for (const st of allStats) {
        const hit = /^(.+?) kills \((.+)\)$/i.exec(st.name ?? '');
        const raid = hit && raidKey(hit[2]);
        if (!raid || !(st.quantity > 0)) continue;
        kills.push({
          raid,
          id: null,
          name: hit[1],
          goat: m.name,
          count: st.quantity,
          at: st.last_updated_timestamp ? new Date(st.last_updated_timestamp).toISOString() : now,
        });
      }
      const instances = (data.expansions ?? []).flatMap((x) => x.instances ?? []);
      if (!instances.length && Object.keys(data).some((k) => !['_links', 'character'].includes(k)) && !sampled) {
        sampled = true;
        console.warn('  raid encounters in an unexpected shape; sample:', JSON.stringify(data).slice(0, 500));
      }
      for (const inst of instances) {
        const raid = raidKey(inst.instance?.name);
        if (!raid) continue;
        for (const mode of inst.modes ?? []) {
          for (const e of mode.progress?.encounters ?? []) {
            if (!e.completed_count || !e.encounter?.name) continue;
            if (kills.some((x) => x.goat === m.name && x.raid === raid && x.name === e.encounter.name)) continue;
            kills.push({
              raid,
              id: e.encounter.id ?? null,
              name: e.encounter.name,
              goat: m.name,
              count: e.completed_count,
              at: e.last_kill_timestamp ? new Date(e.last_kill_timestamp).toISOString() : now,
            });
          }
        }
      }
    } catch {
      failures++;
    }
  });
  if (failures) console.warn(`  ${failures} raid encounter list(s) failed to load`);
  if (!bdLogged) console.log(`  barrow deeps stats: none found across ${read.size} goat(s)`);

  // Fold kills into the bosses. A goat read this sync gets fresh counts; anyone else (a failed fetch,
  // or a goat who has since left) keeps what was on file, since the kill still happened.
  const firsts = [];
  for (const [k, raid] of Object.entries(raids)) {
    const mine = kills.filter((x) => x.raid === k);
    const names = [...new Set([...raid.bosses.map((b) => b.name), ...mine.map((x) => x.name)])];
    raid.bosses = names.map((name) => {
      const old = raid.bosses.find((b) => b.name === name);
      const here = mine.filter((x) => x.name === name);
      const killers = new Map((old?.killers ?? []).filter((g) => !read.has(g.name)).map((g) => [g.name, g]));
      for (const x of here) killers.set(x.goat, { name: x.goat, kills: x.count, last: x.at });
      const firstKill = old?.firstKill ?? here.map((x) => x.at).sort()[0] ?? now;
      if (!old) firsts.push({ raid: k, name, firstKill, killers: [...killers.keys()] });
      return { name, id: old?.id ?? here[0]?.id ?? null, firstKill, killers: [...killers.values()].sort((a, b) => a.name.localeCompare(b.name)) };
    }).sort((a, b) => a.firstKill.localeCompare(b.firstKill) || a.name.localeCompare(b.name));
  }

  // One news post per raid per day of first kills; a clear gets its own line.
  const total = { 'barrow-deeps': 8, 'hyjal-summit': 13, 'onyxias-lair': 1 };
  for (const k of Object.keys(FOREVER_RAIDS)) {
    const fs = firsts.filter((f) => f.raid === k);
    if (!fs.length || !prev) continue; // the first sync records a baseline without posting
    const raid = raids[k];
    const down = raid.bosses.length;
    const bosses = fs.map((f) => f.name);
    const list = bosses.length === 1 ? bosses[0] : `${bosses.slice(0, -1).join(', ')} and ${bosses.at(-1)}`;
    const goats = new Set(fs.flatMap((f) => f.killers)).size;
    newPosts.push({
      id: `forever-raid-${day}-${k}-${down}`,
      title: down >= total[k] ? `${raid.name} cleared` : `First kill in ${raid.name}: ${list}`,
      date: day,
      author: CURATOR_NAME,
      category: 'raid',
      summary: `${down < total[k] ? `${down} of ${total[k]} bosses down.` : total[k] === 1 ? `${list} is down.` : `All ${total[k]} bosses down.`} ${goats} ${goats === 1 ? 'goat has' : 'goats have'} the kill.`,
      auto: true,
    });
  }

  await writeJson('forever-raids.json', { updatedAt: now, raids });
  const downAll = Object.values(raids).reduce((n, r) => n + r.bosses.length, 0);
  console.log(`  raids: ${downAll} boss(es) down, ${firsts.length} new this sync`);
}

// ---------- 3b. WoW: Forever gear (goats at 50 and up) ----------
//
// forever-gear.json holds, per goat at gearMinLevel or above: what they have equipped, their set progress, and a
// character render. Blizzard's equipment API has no item level or icon, so those come from Wowhead's
// tooltip API and are cached in `items` (item data doesn't change within a patch).
// `log` is permanent: every epic, legendary or set piece a goat has equipped since tracking began,
// once per item per goat, so swapping between two gear sets doesn't log the same pieces again.
// Goats below the cap are logged too, so their history is there when they arrive, but they don't
// show in the activity feed or news until they're at the cap. The site filters the rest.

const QUALITY_RANK = { POOR: 0, COMMON: 1, UNCOMMON: 2, RARE: 3, EPIC: 4, LEGENDARY: 5, ARTIFACT: 6 };
const WOWHEAD_QUALITY = ['POOR', 'COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY', 'ARTIFACT'];
const notable = (item) => (QUALITY_RANK[item.quality] ?? 0) >= QUALITY_RANK.EPIC || item.setId != null;

async function updateGear({ api, members, fresh, newPosts, now, day, maxLevel, gearMinLevel }) {
  const prev = await readJson('forever-gear.json', null);
  const goats = { ...(prev?.goats ?? {}) };
  const items = { ...(prev?.items ?? {}) };
  const log = [...(prev?.log ?? [])];
  const logged = new Set(log.map((e) => `${e.name}|${e.id}`));

  // Goats at 50+ with no gear on file yet, or who logged in since their gear was last read.
  const geared = members.filter((m) => (m.level ?? 0) >= Math.min(gearMinLevel, maxLevel));
  const toFetch = geared.filter((m) => !goats[m.name]?.talents || (m.lastLogin && m.lastLogin > goats[m.name].checkedAt));
  const bisLists = (await readJson('forever-bis.json', null))?.lists ?? {};

  let failures = 0;
  await mapLimit(toFetch, 4, async (m) => {
    try {
      const slug = encodeURIComponent(m.slug);
      const [eq, media, specs] = await Promise.all([
        api(`/profile/wow/character/${slug}/equipment`),
        api(`/profile/wow/character/${slug}/character-media`).catch(() => null),
        api(`/profile/wow/character/${slug}/specializations`).catch(() => null),
      ]);
      // Points per talent tree, active group first: [{ active, trees: { 'Feral Combat': 32, ... } }]
      const talents = specs?.specialization_groups?.map((g) => ({
        active: !!g.is_active,
        trees: Object.fromEntries((g.specializations ?? []).map((x) => [x.specialization_name, x.spent_points])),
      })).sort((a, b) => Number(b.active) - Number(a.active));
      const before = goats[m.name];
      const asset = (key) => media?.assets?.find((a) => a.key === key)?.value ?? null;
      const gear = {
        checkedAt: now,
        render: asset('main-raw') ?? before?.render ?? null,
        avatar: asset('avatar') ?? before?.avatar ?? null,
        talents: talents?.length ? talents : before?.talents ?? null,
        items: (eq.equipped_items ?? []).map((i) => ({
          slot: i.slot?.type,
          id: i.item?.id,
          name: i.name,
          quality: i.quality?.type ?? 'COMMON',
          ...(i.inventory_type?.type ? { inv: i.inventory_type.type } : {}),
          ...(i.set?.item_set?.id != null ? { setId: i.set.item_set.id } : {}),
          ...(i.enchantments?.length ? { enchant: i.enchantments.map((x) => x.display_string.replace(/^Enchanted: /, '')).join(', ') } : {}),
        })),
        sets: (eq.equipped_item_sets ?? []).map((s) => ({
          id: s.item_set.id,
          name: s.item_set.name,
          equipped: s.items.filter((x) => x.is_equipped).length,
          total: s.items.length,
          pieces: s.items.map((x) => ({ id: x.item.id, name: x.item.name, equipped: !!x.is_equipped })),
          bonuses: (s.effects ?? []).map((e) => ({
            count: e.required_count,
            text: e.display_string.replace(/^\(\d+\) /, '').replace(/^Set: /, ''),
          })),
        })),
      };
      gear.bis = bisFor(gear, m, bisLists);
      goats[m.name] = gear;
      // Worn pieces on the goat's list: ranked BiS, or a listed alternative. Both count toward it.
      const onList = new Map((gear.bis?.slots ?? []).filter((x) => x.status !== 'missing').map((x) => [x.current.id, x.status]));
      const bisTotal = gear.bis?.slots.length ?? 0;
      const bisOn = onList.size;

      // When it happened: the session that started inside the window, else somewhere in the window.
      const since = before?.checkedAt;
      const t = m.lastLogin && since && m.lastLogin > since && m.lastLogin <= now
        ? { at: m.lastLogin }
        : { at: now, approx: true, ...(since ? { after: since } : {}) };

      for (const item of gear.items) {
        const key = `${m.name}|${item.id}`;
        const listedAs = onList.get(item.id);
        const isBis = listedAs === 'bis';
        if (!(notable(item) || listedAs) || logged.has(key)) continue;
        // New since the last read? Anything already worn then (say a blue that only now counts, because
        // it's on the goat's BiS list) is logged without a date, like the first read.
        const isNew = !!before && !before.items.some((i) => i.id === item.id);
        logged.add(key);
        const set = item.setId != null ? gear.sets.find((s) => s.id === item.setId) : null;
        const entry = {
          name: m.name,
          classId: m.classId,
          id: item.id,
          item: item.name,
          quality: item.quality,
          slot: item.slot,
          ...(set ? { set: set.name } : {}),
          ...(isBis ? { bis: true } : {}),
          ...(listedAs === 'alt' ? { listed: true } : {}),
          // The first read of a goat's gear is a baseline: we know they have it, not when they got it.
          ...(isNew ? t : { at: now, baseline: true }),
        };
        log.push(entry);
        if (!isNew || (m.level ?? 0) < maxLevel) continue;
        fresh.push({
          type: 'gear',
          ...t,
          name: m.name,
          classId: m.classId,
          item: { id: item.id, name: item.name, quality: item.quality },
          ...(set ? { set: { name: set.name, equipped: set.equipped, total: set.total } } : {}),
          ...(listedAs ? { bis: { have: bisOn, total: bisTotal, ...(isBis ? { gold: true } : {}) } } : {}),
        });
        if (item.quality === 'LEGENDARY') {
          newPosts.push({
            id: `forever-legendary-${day}-${item.id}-${m.slug}`,
            title: `${m.name} equipped ${item.name}`,
            date: day,
            author: CURATOR_NAME,
            category: 'milestone',
            summary: 'A legendary, in the herd. It is exactly as rare as it sounds.',
            auto: true,
          });
        }
      }

      // A full armor set finished since the last read (and not already finished before it). Small
      // crafted pairs like Devilsaur still show in the activity row, just not as news.
      if (before && (m.level ?? 0) >= maxLevel) {
        for (const s of gear.sets) {
          const was = before.sets?.find((x) => x.id === s.id);
          if (s.total < 5 || s.equipped < s.total || (was && was.equipped >= was.total)) continue;
          newPosts.push({
            id: `forever-set-${day}-${s.id}-${m.slug}`,
            title: `${m.name} completed ${s.name}`,
            date: day,
            author: CURATOR_NAME,
            category: 'milestone',
            summary: `All ${s.total} pieces, worn at once.`,
            auto: true,
          });
        }
      }
    } catch {
      failures++;
    }
  });

  // Goats who left the guild or dropped below 50 (it happens on a re-roll) fall off.
  const gearedNames = new Set(geared.map((m) => m.name));
  for (const name of Object.keys(goats)) if (!gearedNames.has(name)) delete goats[name];

  // Lists refresh weekly, so goats who weren't read this time get their BiS progress recomputed too.
  const byName = new Map(geared.map((m) => [m.name, m]));
  for (const [name, g] of Object.entries(goats)) g.bis = bisFor(g, byName.get(name), bisLists);

  // Slots on the list per goat per day (last 120 days), for the journey chart: [listed, of which BiS]
  const bisHistory = { ...(prev?.bisHistory ?? {}) };
  bisHistory[day] = Object.fromEntries(
    Object.entries(goats).filter(([, g]) => g.bis).map(([name, g]) => [name, [g.bis.have + g.bis.alt, g.bis.have]]),
  );
  for (const d of Object.keys(bisHistory).sort().slice(0, -120)) delete bisHistory[d];

  // Item level and icon for every equipped item and BiS target we haven't seen, from Wowhead.
  const missing = [...new Set(Object.values(goats).flatMap((g) => [...g.items.map((i) => i.id), ...(g.bis?.slots ?? []).map((x) => x.id)]))]
    .filter((id) => id != null && !items[id]);
  let wowheadFailures = 0;
  await mapLimit(missing, 4, async (id) => {
    try {
      const t = await getJson(`https://nether.wowhead.com/forever/tooltip/item/${id}`);
      const ilvl = Number(/<!--ilvl-->(\d+)/.exec(t.tooltip ?? '')?.[1]) || null;
      items[id] = { ilvl, icon: t.icon ?? null, quality: WOWHEAD_QUALITY[t.quality] ?? null };
    } catch {
      wowheadFailures++;
    }
  });

  await writeJson('forever-gear.json', {
    updatedAt: now,
    goats,
    items,
    log: log.filter((e) => gearedNames.has(e.name)).sort((a, b) => b.at.localeCompare(a.at) || a.name.localeCompare(b.name)),
    bisHistory,
  });
  const newGear = fresh.filter((e) => e.type === 'gear').length;
  console.log(`  gear: read ${toFetch.length - failures} of ${toFetch.length} goat(s) at ${gearMinLevel}+, ${newGear} new notable item(s), ${missing.length - wowheadFailures} item(s) looked up on Wowhead`);
  if (failures) console.warn(`  ${failures} equipment read(s) failed`);
  if (wowheadFailures) console.warn(`  ${wowheadFailures} Wowhead lookup(s) failed`);
}

// ---------- 3c. BiS lists ----------
//
// Per-spec BiS guides from Wowhead (one page per spec). The guide text ships in the page as Wowhead
// markup inside WH.markup.printHtml("..."), with names for every item, NPC, quest, zone and so on in
// WH.Gatherer.addData(type, 16, {...}) calls, so no browser is needed. Each guide has a section per slot
// ([h3 toc="Head"] ...) holding a ranked table: rows ranked "BiS" are the picks, the rest alternatives.
// Some guides also open with a summary table, one row per slot ("Ring 1", "Main Hand"...); where it
// exists its row is the first pick for that slot. Refreshed at most weekly into forever-bis.json; a
// page that fails or parses badly keeps its previous copy. bisFor() scores a goat's gear against it.
//
// Since the raids opened (Dec 9) the guides lead with raid BiS and keep their old pre-raid lists in tabs
// of their own ("Pre-Raid BiS", "Budget Pre-Raid", "Pre-raid Realistic"...). Raid BiS comes from the
// summary table or Wowhead gear planner outside those tabs; many guides only updated that and left the
// per-slot tables on pre-raid picks. So where the guide has a raid summary, its items are the only BiS
// for the slot. Everything else listed, pre-raid tabs included, still counts toward the list as an option.

const BIS_SOURCE = 'https://www.wowhead.com/forever/guide/classes';
const BIS_SPECS = {
  druid: ['balance', 'feral-dps', 'feral-tank', 'restoration'],
  hunter: ['beast-mastery', 'marksmanship', 'survival'],
  mage: ['arcane', 'fire', 'frost'],
  paladin: ['holy', 'protection', 'retribution'],
  priest: ['discipline', 'holy', 'shadow'],
  rogue: ['assassination', 'combat', 'subtlety'],
  shaman: ['elemental', 'enhancement', 'restoration'],
  warlock: ['affliction', 'demonology', 'destruction'],
  warrior: ['arms', 'fury', 'protection'],
};
// Guides whose slot sections have a tab per build: each named tab becomes its own list
// (hunter/survival/full-melee). Other guides use tabs for other things (mage "General DPS" vs "Target
// or Zone specific"); those stay one list, every tab read together. Pre-raid tabs are the exception
// (see above): their items are always options, never picks.
const BIS_BUILDS = { 'hunter/survival': ['Full Melee', 'Melee Weaving'] };
const bisUrl = (cls, spec) =>
  spec.startsWith('feral-') ? `${BIS_SOURCE}/${cls}/feral/bis-gear-${spec.slice(6)}` : `${BIS_SOURCE}/${cls}/${spec}/bis-gear`;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const titleCase = (s) => s.split('-').map((w) => (w === 'dps' ? 'DPS' : w[0].toUpperCase() + w.slice(1))).join(' ');
// Classic talent trees whose names differ from the guide's spec slug
const TREE_LIST = { 'elemental-combat': 'elemental', 'shadow-magic': 'shadow' };
const CLASS_SLUG = { 1: 'warrior', 2: 'paladin', 3: 'hunter', 4: 'rogue', 5: 'priest', 7: 'shaman', 8: 'mage', 9: 'warlock', 11: 'druid' };
// Talents say Feral Combat but not bear or cat. Goats whose role we know use that list; any other
// feral druid is scored against both and gets whichever they're further along. The same goes for a
// spec whose guide has several builds (Survival: full melee or melee weaving). A goat with two specs
// can also be set to the list for their inactive one (leveling as shadow, gearing for holy); the
// active-talent list then shows as the off-spec.
const BIS_ROLE = {
  'Chieph Beef': 'druid/feral-tank',
  'Dunka Dunka': 'priest/holy',
  'Mully Midrange': 'hunter/survival/full-melee',
};

// Guide sections -> a slot group. Weapons are pooled for the main hand; two-handers are told apart by
// their equip slot in Wowhead's item data. Ammo and quivers aren't in the equipment data.
const BIS_GROUPS = [
  ['Head', /^head/, ['HEAD']], ['Neck', /^neck/, ['NECK']], ['Shoulders', /^shoulder/, ['SHOULDER']],
  ['Back', /^back|^cloak/, ['BACK']], ['Chest', /^chest/, ['CHEST']], ['Wrists', /^wrist/, ['WRIST']],
  ['Hands', /^hand|^glove/, ['HANDS']], ['Waist', /^waist|^belt/, ['WAIST']], ['Legs', /^leg/, ['LEGS']],
  ['Feet', /^feet|^boot/, ['FEET']], ['Ring', /^ring/, ['FINGER_1', 'FINGER_2']],
  ['Trinket', /^trinket/, ['TRINKET_1', 'TRINKET_2']],
  ['Main hand', /^(?!ranged).*weapon|^main hand/, ['MAIN_HAND']], ['Off hand', /^off ?hand|^shield/, ['OFF_HAND']],
  ['Ranged', /^ranged|^wand|^idol|^libram|^relic|^totem/, ['RANGED']],
];
const PRE_RAID_TAB = /pre.?(raid|bis)|budget|low effort|approachable|realistic/i;
// Gear planner embeds ([gear-planner=class/race/hash]) are decoded by Wowhead; items come back with an
// inventory type, which says the slot group. One-handers fill the off hand too when nothing else does.
const PLANNER_ITEMS = 'https://www.wowhead.com/forever/gear-planner/embed-items?build=';
const INV_GROUP = {
  1: 'Head', 2: 'Neck', 3: 'Shoulders', 16: 'Back', 5: 'Chest', 20: 'Chest', 9: 'Wrists', 10: 'Hands', 6: 'Waist',
  7: 'Legs', 8: 'Feet', 11: 'Ring', 12: 'Trinket', 13: 'Main hand', 17: 'Main hand', 21: 'Main hand',
  14: 'Off hand', 22: 'Off hand', 23: 'Off hand', 15: 'Ranged', 25: 'Ranged', 26: 'Ranged', 28: 'Ranged',
};

/** Tab regions of guide markup, nested tabs included: [{ name, start, end }] (end is past the [/tab]). */
function tabRegions(markup) {
  const out = [];
  const stack = [];
  for (const m of markup.matchAll(/\[tab name=(?:"([^"]*)"|([^\s\]]*))[^\]]*\]|\[\/tab\]/g)) {
    if (m[0] !== '[/tab]') stack.push({ name: m[1] ?? m[2], start: m.index });
    else if (stack.length) out.push({ ...stack.pop(), end: m.index + m[0].length });
  }
  return out;
}

/** The markup with pre-raid tabs blanked out (raid), or with everything else blanked (pre-raid). Lengths
 *  and positions stay the same, so sections cut at the same headings line up in both. */
function splitPreRaid(markup) {
  const pre = tabRegions(markup).filter((t) => PRE_RAID_TAB.test(t.name));
  const inPre = (i) => pre.some((t) => i >= t.start && i < t.end);
  let raid = '';
  let preOnly = '';
  for (let i = 0; i < markup.length; i++) {
    const c = markup[i];
    const keep = c === '\n' ? c : ' ';
    if (inPre(i)) { raid += keep; preOnly += c; } else { raid += c; preOnly += keep; }
  }
  return { raid, pre: preOnly };
}

const guideMarkup = (html) =>
  [...html.matchAll(/WH\.markup\.printHtml\(("(?:[^"\\]|\\.)*")/g)].map((m) => JSON.parse(m[1])).sort((a, b) => b.length - a.length)[0] ?? '';

/** Every gear planner build in the guide, for updateBisLists() to decode before parsing. */
function guidePlanners(html) {
  return [...new Set([...guideMarkup(html).matchAll(/\[gear-planner=([^\]\s]+)\]/g)].map((m) => m[1]))];
}

const groupFor = (heading) => BIS_GROUPS.find(([, re]) => re.test(heading.toLowerCase().trim())) ?? null;
// Gatherer type ids for the markup tags that name things
const GATHERER = { npc: 1, object: 2, item: 3, quest: 5, spell: 6, zone: 7, faction: 8, currency: 17 };
const SKILL = { 164: 'Blacksmithing', 165: 'Leatherworking', 171: 'Alchemy', 197: 'Tailoring', 202: 'Engineering', 333: 'Enchanting' };

function parseWowheadGuide(html, buildNames = [], planners = {}) {
  const markup = guideMarkup(html);
  const split = splitPreRaid(markup);
  const data = {};
  for (const m of html.matchAll(/WH\.Gatherer\.addData\((\d+), \d+, (\{.*?\})\);/g)) {
    try { Object.assign((data[m[1]] ??= {}), JSON.parse(m[2])); } catch { /* not every call is plain JSON */ }
  }
  const nameOf = (type, id) => data[GATHERER[type]]?.[id]?.name_enus ?? null;
  const item = (id) => data[3]?.[id] ?? null;

  // Markup cell -> readable text: tags become the names they point at
  const text = (cell) => decodeEntities(cell
    .replace(/\[money currency=(\d+),(\d+)\]/g, (_, c, n) => `${n} ${nameOf('currency', c) ?? 'currency'}`)
    .replace(/\[money=(\d+)\]/g, (_, n) => `${Math.round(Number(n) / 10000)}g`)
    .replace(/\[skill=(\d+)\]/g, (_, id) => SKILL[id] ?? '')
    .replace(/\[(npc|object|item|quest|spell|zone|faction|currency)=(\d+)[^\]]*\]/g, (_, t, id) => nameOf(t, id) ?? '')
    .replace(/\[br\]/g, ' / ')
    .replace(/\[icon[^\]]*\]\[\/icon\]|\[img[^\]]*\]/g, '')
    .replace(/\[\/?[a-z][^\]]*\]/gi, ''))
    .replace(/\(\s*\)/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s/,]+|[\s/,]+$/g, '')
    .trim();
  // "Recipe (Leatherworking): reagent x6, reagent x20..." -> drop the reagents
  const source = (cell) => {
    const t = text(cell).replace(/:\s[^:]*\sx\d[\s\S]*$/, '').replace(/ \/ \(/g, ' (');
    return t && t !== '-' ? (t.length > 90 ? t.slice(0, 89).trimEnd() + '…' : t) : null;
  };
  const sides = (cell) => [...cell.matchAll(/side_(horde|alliance)|icons\/(horde)\.png|images\/27798\.png/g)]
    .map((m) => (m[1] ?? m[2] ?? 'alliance').toUpperCase());

  // One table row -> options (a row naming one item per faction becomes one option per faction)
  const optionsOf = (cells) => {
    const [rankCell, itemCell = '', sourceCell = ''] = cells;
    const ids = [...itemCell.matchAll(/\[item=(\d+)/g)].map((m) => Number(m[1]));
    if (!ids.length) return [];
    const rank = text(rankCell).toLowerCase();
    const rowFaction = /\bhorde\b/.test(rank) ? 'HORDE' : /\balliance\b/.test(rank) ? 'ALLIANCE' : null;
    const src = source(sourceCell);
    const s = sides(sourceCell);
    // The guide's own rank wording, tidied: "BIS Defensive" -> "BiS Defensive", "Good]" -> "Good"
    const rankLabel = text(rankCell).replace(/[\[\]]/g, '').replace(/\bbis\b/gi, 'BiS').trim() || null;
    const make = (group, faction, from = src) => {
      const info = item(group[0]);
      return {
        ids: group,
        name: info?.name_enus ?? `Item ${group[0]}`,
        source: from,
        rank: rankLabel,
        icon: info?.icon ?? null,
        quality: WOWHEAD_QUALITY[info?.quality] ?? null,
        ...(faction ? { faction } : {}),
        ...(group.some((id) => item(id)?.jsonequip?.slotbak === 17) ? { twoHand: true } : {}),
      };
    };
    // "BiS", "BIS Defensive", "BiS (Horde)" are picks; "Near BiS", "BiS against Undead" and the like aren't
    const bis = /^bis\b/.test(rank) && !/against|\bvs\b|situational|biome|\bin (marsh|grassland)/.test(rank);
    if (ids.length > 1 && s.length === ids.length) {
      // Sources are listed in the same order, one per line
      const each = src?.split(' / ');
      return ids.map((id, i) => ({ bis, opt: make([id], s[i], each?.length === ids.length ? each[i] : src) }));
    }
    return [{ bis, opt: make(ids, rowFaction ?? (s.length === 1 ? s[0] : null)) }];
  };
  const cellsOf = (chunk) => [...chunk.matchAll(/\[tr\]([\s\S]*?)\[\/tr\]/g)]
    .map((m) => [...m[1].matchAll(/\[td[^\]]*\]([\s\S]*?)\[\/td\]/g)].map((c) => c[1]));
  const isHeader = (cells) => cells.some((c) => /^\s*\[b\](rank|item|source)\[\/b\]\s*$/i.test(c));
  const rowsOf = (chunk) => cellsOf(chunk).filter((cells) => cells.length >= 2 && !isHeader(cells));
  // Ranked rows of every table in a section as [rank, item, source], going by each table's header.
  // Tables without a Rank column (the "Other options" lists under some tables) rank as "Other option".
  const rankedRows = (chunk) => [...chunk.matchAll(/\[table[\s\S]*?\[\/table\]/g)].flatMap((t) => {
    const rows = cellsOf(t[0]);
    const head = rows.find(isHeader)?.map((c) => text(c).toLowerCase()) ?? ['rank', 'item', 'source'];
    const col = (name, fallback) => (head.indexOf(name) >= 0 ? head.indexOf(name) : fallback);
    // No "Rank" column: a third column ("Situation" and the like) stands in for it; with only item
    // and source, the row is just another option
    const other = head.findIndex((h) => h !== 'item' && h !== 'source');
    const [r, i, so] = head.includes('rank') ? [col('rank', 0), col('item', 1), col('source', 2)]
      : head.length > 2 && other >= 0 ? [other, col('item', 1), col('source', 2)]
      : [-1, col('item', 0), col('source', 1)];
    return rows.filter((cells) => cells.length >= 2 && !isHeader(cells))
      .map((cells) => [r < 0 ? 'Other option' : cells[r] ?? '', cells[i] ?? '', cells[so] ?? '']);
  });

  // Builds named in BIS_BUILDS are read from their own tab in each slot section. A build missing from
  // the guide is skipped with a warning; with none found the guide is read as one list.
  const tabsOf = (chunk) => [...chunk.matchAll(/\[tab name="([^"]*)"\]([\s\S]*?)\[\/tab\]/g)].map((m) => [m[1], m[2]]);
  const heads = [...markup.matchAll(/\[h3 toc="([^"]*)"\]/g)];
  // Each slot section as [group, raid part, pre-raid part]
  const chunks = heads.map((h, i) => {
    const end = heads[i + 1]?.index ?? markup.length;
    return [groupFor(h[1]), split.raid.slice(h.index, end), split.pre.slice(h.index, end)];
  }).filter(([g]) => g);
  const tabNames = new Set(chunks.flatMap(([, c]) => tabsOf(c).map(([name]) => name)));
  const builds = buildNames.filter((name) => tabNames.has(name) || console.warn(`  no "${name}" tab in the guide`));
  const groupsFor = (build) => {
    const pick = (chunk) => (build ? tabsOf(chunk).find(([name]) => name === build)?.[1] ?? chunk : chunk);
    // The summary comes from the gear planner tab of the same name, when there is one
    const planner = build ? tabsOf(split.raid).find(([name]) => name === build)?.[1] : null;
    // The pre-raid set: tabs named for the build ("Full Melee Pre-BiS") when there are any, else all of them
    const preTabs = tabRegions(markup).filter((t) => PRE_RAID_TAB.test(t.name));
    const own = build ? preTabs.filter((t) => t.name.startsWith(build)) : [];
    const preFrom = (own.length ? own : preTabs).map((t) => markup.slice(t.start, t.end)).join('\n');
    return readGroups(chunks.map(([g, c, pre]) => [g, pick(c), pre]), planner ?? split.raid, preFrom);
  };
  const updated = /"dateModified":"(\d{4}-\d{2}-\d{2})/.exec(html)?.[1] ?? null;
  return builds.length
    ? { updated, builds: builds.map((name) => ({ name, groups: groupsFor(name) })) }
    : { updated, groups: groupsFor(null) };

  function readGroups(sections, summaryFrom, preFrom) {
    // The summary table: the first one whose rows are named after slots
    const SUMMARY = {
      head: 'Head', neck: 'Neck', shoulders: 'Shoulders', back: 'Back', chest: 'Chest', wrist: 'Wrists', wrists: 'Wrists',
      hands: 'Hands', waist: 'Waist', legs: 'Legs', feet: 'Feet', 'ring 1': 'Ring', 'ring 2': 'Ring', 'trinket 1': 'Trinket',
      'trinket 2': 'Trinket', 'main hand': 'Main hand', 'off hand': 'Off hand', ranged: 'Ranged',
    };
    // The raid set: every gear planner outside the pre-raid tabs (a guide can have several builds:
    // "Shieldsworn Offensive", "Shockprot Offensive"). Guides without one use their summary tables.
    // Those also give the source for planner items no slot section lists. Enchant tables also name
    // slots but stop around 10 rows.
    const summarySource = {};
    const plannerItems = {}; // id -> Wowhead's item data, for planner items the guide text doesn't name
    const readSummary = (from) => {
      const fromTables = {};
      const fromPlanners = {};
      const add = (into, label, id) => { if (!into[label]?.includes(id)) (into[label] ??= []).push(id); };
      for (const t of from.matchAll(/\[table[\s\S]*?\[\/table\]/g)) {
        const rows = rowsOf(t[0]).filter((c) => SUMMARY[text(c[0]).toLowerCase()]);
        if (rows.length < 12) continue;
        for (const cells of rows) {
          const id = Number(/\[item=(\d+)/.exec(cells[1])?.[1]);
          if (!id) continue;
          add(fromTables, SUMMARY[text(cells[0]).toLowerCase()], id);
          summarySource[id] ??= source(cells[2] ?? '');
        }
      }
      const builds = [...from.matchAll(/\[gear-planner=([^\]\s]+)\]/g)].map((m) => m[1]).filter((b) => planners[b]?.length);
      for (const build of builds) {
        const items = planners[build];
        const offHand = items.some((i) => INV_GROUP[i.inventoryType] === 'Off hand');
        for (const i of items) {
          const labels = [INV_GROUP[i.inventoryType], ...(i.inventoryType === 13 && !offHand ? ['Off hand'] : [])].filter(Boolean);
          for (const label of labels) add(fromPlanners, label, i.id);
          plannerItems[i.id] = i;
        }
      }
      return { tables: fromTables, planners: fromPlanners, hasPlanner: builds.length > 0 };
    };
    const raid = readSummary(summaryFrom);
    const preRaid = readSummary(preFrom);
    const summary = raid.hasPlanner ? raid.planners : raid.tables;
    const itemInfo = (id) => {
      const g = item(id);
      if (g) return { name: g.name_enus, icon: g.icon ?? null, quality: WOWHEAD_QUALITY[g.quality] ?? null, twoHand: g.jsonequip?.slotbak === 17 };
      const p = plannerItems[id];
      if (p) return { name: p.name, icon: p.icon ?? null, quality: WOWHEAD_QUALITY[p.quality] ?? null, twoHand: p.inventoryType === 17 };
      return { name: `Item ${id}`, icon: null, quality: null, twoHand: false };
    };

    // Slot sections
    const groups = {};
    sections.forEach(([g, chunk, pre]) => {
      const [label, , slots] = g;
      const entry = (groups[label] ??= { label, slots, picks: [], alternatives: [] });
      const rows = [...rankedRows(chunk).map((r) => [r, false]), ...rankedRows(pre).map((r) => [r, true])];
      for (const [cells, preRaid] of rows) {
        for (const { bis, opt } of optionsOf(cells)) {
          if ([...entry.picks, ...entry.alternatives].some((o) => o.ids.join() === opt.ids.join())) continue;
          if (preRaid && bis) opt.rank = 'Pre-raid BiS';
          (bis && !preRaid ? entry.picks : entry.alternatives).push(opt);
        }
      }
    });
    // Summary items are the slot's BiS (pulled up from the alternatives if ranked lower there). The slot
    // section's other "BiS" rows become options: pre-raid ones if the section has none of the summary's
    // picks (it wasn't updated for the raids), otherwise an alternative BiS.
    for (const [label, ids] of Object.entries(summary)) {
      const g = groups[label];
      if (!g) continue;
      const stale = !g.picks.some((o) => o.ids.some((id) => ids.includes(id)));
      const chosen = ids.map((id) => {
        const opt = [...g.picks, ...g.alternatives].find((o) => o.ids.includes(id));
        if (opt) {
          if (!g.picks.includes(opt)) opt.rank = 'BiS';
          return opt;
        }
        const info = itemInfo(id);
        const elsewhere = Object.values(groups).flatMap((x) => [...x.picks, ...x.alternatives]).find((o) => o.ids.includes(id));
        return { ids: [id], name: info.name, source: summarySource[id] ?? elsewhere?.source ?? null, rank: 'BiS', icon: info.icon, quality: info.quality, ...(info.twoHand ? { twoHand: true } : {}) };
      }).filter((o, i, all) => all.indexOf(o) === i);
      const demoted = g.picks.filter((o) => !chosen.includes(o));
      for (const o of demoted) if (/^bis$/i.test(o.rank ?? 'BiS')) o.rank = stale ? 'Pre-raid BiS' : 'Alternative BiS';
      g.picks = chosen;
      g.alternatives = [...demoted, ...g.alternatives.filter((o) => !chosen.includes(o))];
    }
    // The pre-raid sets (planners and tables) stay on the list as options
    for (const from of [preRaid.planners, preRaid.tables]) {
      for (const [label, ids] of Object.entries(from)) {
        const g = groups[label];
        if (!g) continue;
        for (const id of ids) {
          if ([...g.picks, ...g.alternatives].some((o) => o.ids.includes(id))) continue;
          const info = itemInfo(id);
          const elsewhere = Object.values(groups).flatMap((x) => [...x.picks, ...x.alternatives]).find((o) => o.ids.includes(id));
          g.alternatives.push({ ids: [id], name: info.name, source: summarySource[id] ?? elsewhere?.source ?? null, rank: 'Pre-raid BiS', icon: info.icon, quality: info.quality, ...(info.twoHand ? { twoHand: true } : {}) });
        }
      }
    }
    return BIS_GROUPS.map(([label]) => groups[label]).filter((g) => g && (g.picks.length || g.alternatives.length));
  }
}

async function updateBisLists() {
  const prev = await readJson('forever-bis.json', null);
  const age = prev?.updatedAt ? Date.now() - new Date(prev.updatedAt).getTime() : Infinity;
  // A list file from another provider is replaced right away
  if (prev?.source === BIS_SOURCE && age < 6.5 * 864e5 && !process.env.FORCE_BIS) {
    console.log(`  skipped (lists are ${Math.round(age / 864e5)} day(s) old, refreshed weekly)`);
    return;
  }
  const lists = prev?.source === BIS_SOURCE ? { ...(prev?.lists ?? {}) } : {};
  let ok = 0;
  let failed = 0;
  for (const [cls, specs] of Object.entries(BIS_SPECS)) {
    for (const spec of specs) {
      const url = bisUrl(cls, spec);
      try {
        const html = await getText(url);
        const planners = {};
        for (const build of guidePlanners(html)) {
          await new Promise((r) => setTimeout(r, 1000));
          const res = await getJson(PLANNER_ITEMS + encodeURIComponent(build));
          if (!res?.decoded) throw new Error(`gear planner ${build} didn't decode`);
          planners[build] = Object.values(res.items ?? {});
        }
        const { updated, groups, builds } = parseWowheadGuide(html, BIS_BUILDS[`${cls}/${spec}`], planners);
        const title = `${titleCase(spec)} ${titleCase(cls)}`;
        // A guide with builds becomes one list per build: hunter/survival/full-melee and so on
        const found = builds
          ? builds.map((b) => [`${cls}/${spec}/${slugify(b.name)}`, { title: `${title} (${b.name})`, groups: b.groups }])
          : [[`${cls}/${spec}`, { title, groups }]];
        for (const [key, list] of found) {
          const slots = list.groups.reduce((n, g) => n + g.slots.length, 0);
          if (list.groups.length < 12) throw new Error(`${key}: only ${list.groups.length} slot sections parsed (${slots} slots)`);
        }
        for (const key of Object.keys(lists)) if (key === `${cls}/${spec}` || key.startsWith(`${cls}/${spec}/`)) delete lists[key];
        for (const [key, list] of found) lists[key] = { title: list.title, url, updated, groups: list.groups };
        ok++;
      } catch (e) {
        failed++;
        console.warn(`  ${cls}/${spec}: ${e.message}`);
      }
      await new Promise((r) => setTimeout(r, 1000)); // one page a second
    }
  }
  await writeJson('forever-bis.json', { updatedAt: new Date().toISOString(), source: BIS_SOURCE, lists });
  console.log(`  ${ok} list(s) refreshed${failed ? `, ${failed} kept from last time` : ''}`);
}

/** The goat's list (by active talents; set by hand or best-matching for Feral) scored slot by slot:
 *  status 'bis' (an item the guide ranks BiS is equipped), 'alt' (any other item the guide lists for
 *  the slot is), or 'missing'. Both count toward the list; only 'bis' is gold on the site. Rings and
 *  trinkets fill two slots each, from the same pool of picks and alternatives. The off hand counts
 *  only when the main hand isn't a two-hander. Also scores the inactive talent group. */
function bisFor(gear, member, lists) {
  const cls = CLASS_SLUG[member?.classId];
  if (!cls || !gear?.talents?.length) return null;
  const worn = new Map(gear.items.map((i) => [i.slot, i]));
  const score = (key) => {
    const list = lists[key];
    if (!list?.groups) return null;
    const forFaction = (o) => !o.faction || !member.faction || o.faction === member.faction;
    const has = (o, id) => o.ids.includes(id);
    const mh = worn.get('MAIN_HAND');
    const mainGroup = list.groups.find((g) => g.label === 'Main hand');
    const known = mainGroup && mh ? [...mainGroup.picks, ...mainGroup.alternatives].find((o) => has(o, mh.id)) : null;
    const twoHanded = mh ? mh.inv === 'TWOHWEAPON' || !!known?.twoHand : !!mainGroup?.picks.filter(forFaction)[0]?.twoHand;
    const out = [];
    const guide = []; // every listed option per slot group, in the guide's order, for the site to show
    for (const g of list.groups) {
      if (g.label === 'Off hand' && twoHanded) continue;
      let picks = g.picks.filter(forFaction);
      const alts = g.alternatives.filter(forFaction);
      // The main hand's targets follow what's worn: two-handers for a two-hander, one-handers otherwise
      if (g.label === 'Main hand' && picks.some((o) => o.twoHand) && picks.some((o) => !o.twoHand)) {
        picks = [...picks.filter((o) => !!o.twoHand === twoHanded), ...picks.filter((o) => !!o.twoHand !== twoHanded)];
      }
      // Every listed item counts toward the list: ranked BiS ('bis') or any listed alternative ('alt')
      const listed = [...picks, ...alts];
      const rank = (w) => (picks.some((o) => has(o, w.id)) ? 0 : alts.some((o) => has(o, w.id)) ? 1 : 2);
      const queue = g.slots.map((s) => worn.get(s)).filter(Boolean).sort((a, b) => rank(a) - rank(b));
      const unused = [...listed];
      guide.push({
        label: g.label,
        slots: g.slots.length,
        options: listed.map((o) => ({
          id: o.ids[0],
          ...(o.ids.length > 1 ? { ids: o.ids } : {}),
          name: o.name,
          rank: o.rank ?? (picks.includes(o) ? 'BiS' : null),
          bis: picks.includes(o),
          source: o.source ?? null,
          icon: o.icon ?? null,
          quality: o.quality ?? null,
          ...(queue.some((w) => has(o, w.id)) ? { worn: true } : {}),
        })),
      });
      for (let i = 0; i < g.slots.length; i++) {
        const w = queue[i] ?? null;
        const status = !w ? 'missing' : ['bis', 'alt', 'missing'][rank(w)];
        // The piece to show: the worn pick, else the best-ranked one nobody in the group is wearing
        const t = (status === 'bis' && unused.find((o) => has(o, w.id)))
          || unused.find((o) => !queue.some((x) => has(o, x.id)))
          || unused[0] || listed[0];
        if (!t) continue;
        unused.splice(unused.indexOf(t), 1);
        out.push({
          label: g.label,
          id: status === 'bis' ? w.id : t.ids[0],
          name: status === 'bis' ? w.name : t.name,
          source: t.source ?? null,
          alternatives: alts.slice(0, 3).map((o) => ({ name: o.name, source: o.source ?? null })),
          status,
          current: w ? { id: w.id, name: w.name, quality: w.quality } : null,
        });
      }
    }
    const have = out.filter((x) => x.status === 'bis').length;
    const alt = out.filter((x) => x.status === 'alt').length;
    return { list: key, title: list.title, url: list.url, updated: list.updated, have, alt, total: out.length, slots: out, guide };
  };
  // Talent tree with the most points -> list key(s); Feral Combat has a tank and a DPS list, and a
  // guide with builds a list per build. With more than one, the goat gets whichever they're further along.
  const listFor = (trees) => {
    const [tree] = Object.entries(trees).sort((a, b) => b[1] - a[1])[0] ?? [];
    if (!tree) return [];
    const raw = tree.toLowerCase().replace(/ /g, '-');
    const slug = TREE_LIST[raw] ?? raw;
    const keys = slug === 'feral-combat' ? ['feral-tank', 'feral-dps'] : [slug];
    // A spec whose guide has builds has one list per build (hunter/survival/full-melee)
    return keys.flatMap((k) => Object.keys(lists).filter((x) => x === `${cls}/${k}` || x.startsWith(`${cls}/${k}/`)));
  };
  const best = (keys) => keys.map(score).filter(Boolean).sort((a, b) => b.have + b.alt - (a.have + a.alt) || b.have - a.have)[0] ?? null;
  const set = BIS_ROLE[member.name];
  const activeKeys = listFor(gear.talents[0].trees);
  const offKeys = gear.talents[1] ? listFor(gear.talents[1].trees) : [];
  // The hand-set role wins when it's one of the lists either talent spec allows
  const byHandOff = !!set && !activeKeys.includes(set) && offKeys.includes(set);
  const active = set && activeKeys.includes(set) ? { ...score(set), setByHand: true }
    : byHandOff ? { ...score(set), setByHand: true, offTalents: true }
    : best(activeKeys);
  if (!active?.list) return null;
  const off = best((byHandOff ? activeKeys : offKeys).filter((k) => k !== active.list));
  return {
    ...active,
    ...(off && off.list !== active.list ? { offSpec: { list: off.list, title: off.title, have: off.have, alt: off.alt, total: off.total } } : {}),
  };
}

// ---------- main ----------

await mkdir(OUT, { recursive: true });
const newPosts = [];
const failed = [];

for (const [label, fn] of [
  ['Raider.io progression', () => updateRaider(newPosts)],
  ['Blue posts', updateBluePosts],
  ['BiS lists', updateBisLists],
  ['WoW: Forever roster', () => updateForever(newPosts)],
]) {
  console.log(`${label}:`);
  try {
    await fn();
  } catch (e) {
    failed.push(label);
    console.error(`  FAILED: ${e.message}`);
  }
}

const autoNews = await readJson('auto-news.json', []);
const ids = new Set(autoNews.map((p) => p.id));
const fresh = newPosts.filter((p) => !ids.has(p.id));
await writeJson('auto-news.json', [...fresh, ...autoNews].slice(0, MAX_AUTO_NEWS));
console.log(`News: ${fresh.length} new auto post(s)${fresh.length ? ': ' + fresh.map((p) => p.title).join(' | ') : ''}`);

// Fail the job only if both core sources failed, so one flaky API doesn't block the deploy.
if (failed.includes('Raider.io progression') && failed.includes('Blue posts')) process.exit(1);
