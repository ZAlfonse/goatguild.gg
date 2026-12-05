#!/usr/bin/env node
// Reddit reading for the Dark Library. Run by site-curator.yml before the curator starts.
//
// Reddit refuses anonymous requests from servers (and Claude's web fetch can't open it at all), so this
// uses Reddit's API with an app-only token. It collects the week's WoW: Forever threads and, for each
// thread worth reading, its top comments, because the comments are where players compare notes.
//
// Writes .reddit-digest/reddit.json (git-ignored, never committed). Usernames are not kept: each
// commenter gets a short per-thread tag, enough to tell whether several different people agree.
//
// Needs REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET (a "script" app from https://www.reddit.com/prefs/apps).
// Without them it writes a digest that says so and exits cleanly.
//
// Run locally with:  REDDIT_CLIENT_ID=... REDDIT_CLIENT_SECRET=... node scripts/fetch-reddit.mjs

import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, '.reddit-digest');
const OUT = join(OUT_DIR, 'reddit.json');
const UA = process.env.REDDIT_USER_AGENT || 'github-actions:goatguild-library:v1.0';

// Where to look. Listings are per subreddit; searches catch Forever threads in the bigger Classic subs.
const LISTINGS = [
  ['wowforever', 'top', { t: 'week', limit: 100 }],
  ['wowforever', 'hot', { limit: 50 }],
  ['wowforever', 'new', { limit: 50 }],
];
const SEARCHES = [
  ['wowforever', ['tip', 'trick', 'xp', 'exploit', 'hotfix', 'nerf', 'route', 'guide', 'farm', 'datamine', 'strat', 'boss', 'raid', 'PSA'], 'month'],
  ['classicwow', ['forever'], 'week'],
  ['wow', ['"wow forever"'], 'week'],
];
const MAX_THREADS = 60; // threads whose comments get read
const MAX_COMMENTS = 40; // per thread, best first
const MIN_COMMENT_SCORE = 2;
const PAUSE_MS = 700; // stays under the API's 100 requests a minute

const sleep = ms => new Promise(r => setTimeout(r, ms));
const day = s => new Date(s * 1000).toISOString().slice(0, 10);
const clip = (s, n) => (s && s.length > n ? s.slice(0, n) + ' [...]' : s || '');
const tag = (thread, author) => createHash('sha256').update(thread + ':' + author).digest('hex').slice(0, 6);

async function save(digest) {
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT, JSON.stringify(digest, null, 1) + '\n');
}

async function token(id, secret) {
  const res = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': UA,
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error(`token: HTTP ${res.status}`);
  const body = await res.json();
  if (!body.access_token) throw new Error('token: no access_token in response');
  return body.access_token;
}

function api(bearer) {
  return async (path, params = {}) => {
    const qs = new URLSearchParams({ raw_json: '1', ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])) });
    await sleep(PAUSE_MS);
    const res = await fetch(`https://oauth.reddit.com${path}?${qs}`, { headers: { Authorization: `bearer ${bearer}`, 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return res.json();
  };
}

const postOf = d => ({
  id: d.id,
  subreddit: d.subreddit,
  title: d.title,
  flair: d.link_flair_text || undefined,
  url: 'https://www.reddit.com' + d.permalink,
  link: d.is_self ? undefined : d.url,
  posted: day(d.created_utc),
  score: d.score,
  comments: d.num_comments,
  text: clip(d.selftext, 4000) || undefined,
});

function flatten(thread, children, out, depth = 0) {
  for (const c of children || []) {
    if (c.kind !== 't1') continue; // skips "load more" stubs
    const d = c.data;
    if (d.body && d.body !== '[deleted]' && d.body !== '[removed]' && d.score >= MIN_COMMENT_SCORE) {
      out.push({
        by: d.is_submitter ? 'op' : tag(thread, d.author),
        depth,
        score: d.score,
        posted: day(d.created_utc),
        url: 'https://www.reddit.com' + d.permalink,
        text: clip(d.body, 1500),
      });
    }
    if (depth < 3 && d.replies && d.replies.data) flatten(thread, d.replies.data.children, out, depth + 1);
  }
  return out;
}

async function main() {
  const fetched = new Date().toISOString();
  const { REDDIT_CLIENT_ID: id, REDDIT_CLIENT_SECRET: secret } = process.env;
  if (!id || !secret) {
    await save({ fetched, skipped: 'REDDIT_CLIENT_ID / REDDIT_CLIENT_SECRET are not set, so Reddit was not read today.', threads: [] });
    console.log('Reddit: no credentials, skipped.');
    return;
  }

  const get = api(await token(id, secret));
  const errors = [];
  const posts = new Map();
  const add = listing => {
    for (const c of listing?.data?.children || []) if (c.kind === 't3') posts.set(c.data.id, c.data);
  };

  for (const [sub, sort, params] of LISTINGS) {
    try { add(await get(`/r/${sub}/${sort}`, params)); } catch (e) { errors.push(e.message); }
  }
  for (const [sub, terms, t] of SEARCHES) {
    for (const q of terms) {
      try { add(await get(`/r/${sub}/search`, { q, restrict_sr: 'on', sort: 'top', t, limit: 25 })); } catch (e) { errors.push(e.message); }
    }
  }

  // Read the threads with the most conversation first; a thread with no comments has nothing to read.
  const picked = [...posts.values()]
    .filter(d => d.num_comments >= 3 && !d.over_18)
    .sort((a, b) => b.num_comments + b.score / 4 - (a.num_comments + a.score / 4))
    .slice(0, MAX_THREADS);

  const threads = [];
  for (const d of picked) {
    const thread = postOf(d);
    try {
      const [, comments] = await get(`/r/${d.subreddit}/comments/${d.id}`, { sort: 'top', limit: 100, depth: 4 });
      thread.top_comments = flatten(d.id, comments?.data?.children, [])
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_COMMENTS);
    } catch (e) {
      errors.push(e.message);
    }
    threads.push(thread);
  }
  // Threads without enough comments to open are still listed, by title only.
  const unread = [...posts.values()].filter(d => !picked.includes(d)).sort((a, b) => b.score - a.score).slice(0, 100).map(postOf);

  await save({ fetched, threads, other_threads: unread, errors: errors.length ? errors : undefined });
  console.log(`Reddit: ${threads.length} threads read with comments, ${unread.length} more listed, ${errors.length} errors.`);
}

main().catch(async e => {
  console.error('Reddit:', e.message);
  await save({ fetched: new Date().toISOString(), skipped: `Reddit could not be read today (${e.message}).`, threads: [] });
});
