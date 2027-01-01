// Guild News and Announcements
// Hand-written posts live here. Boss kills and level-60 dings are added automatically
// to generated/auto-news.json by the daily job, and merged in `allNews` below.
import autoNews from './generated/auto-news.json';
import { RAIDS_OPEN, FIRST_RESET, lockoutOf } from './foreverRaids';

const raidsOpen = Date.now() >= Date.parse(RAIDS_OPEN);
const firstReset = Date.now() >= FIRST_RESET;
const lockout = lockoutOf(Date.now());
export interface NewsPost {
  id: string;
  title: string;
  date: string; // ISO date string
  author: string;
  category: 'announcement' | 'raid' | 'recruitment' | 'guide' | 'event' | 'milestone';
  summary: string;
  content?: string; // Full content (optional, for future detail pages)
  pinned?: boolean;
  url?: string; // Optional link (auto posts link to Raider.io)
  auto?: boolean; // Written by scripts/update-site-data.mjs
  game?: 'forever' | 'retail'; // Which column it belongs in on the homepage (see newsGame)
  stats?: { value: string; label: string }[]; // Optional row of small stat tiles under the summary
}

/** Forever posts lead the homepage; retail posts live in the collapsed Retail section.
 *  Auto posts don't carry `game`, so Forever dings are recognised by their id. */
export const newsGame = (post: NewsPost): 'forever' | 'retail' =>
  post.game ?? (post.id.startsWith('forever-') ? 'forever' : 'retail');

export const news: NewsPost[] = [
  // Sonya Darkhallow, the first Barrow Deeps kill the sync has seen: Dec 30 04:32 UTC (Dec 29, 8:32 pm PST), in
  // lockout 4, Clo Vis the only goat on record. Nothing synced for Ravus and Darlissa or Del'lynar Songwood, and
  // the site doesn't guess. Onyxia times from generated/forever-raids.json. Pinned while lockout 4 runs.
  ...(lockout >= 4 ? [{
    id: 'forever-sonya-darkhallow',
    title: 'Sonya Darkhallow, in the Seat of the Raven',
    date: '2026-12-29',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "Sonya Darkhallow, last of the eight on Blizzard's list, died on Tuesday, Dec 29, at 8:32 pm PST, the first night of lockout 4. Clo Vis had killed Onyxia at 12:48 pm the same day. A full Tuesday. The sync has Clo Vis as the only goat with the kill, and has nothing for Ravus and Darlissa or Del'lynar Songwood, the two ahead of her. The site leaves them standing until someone says otherwise. With the five from Dec 17, that's six of eight in Barrow Deeps.",
    pinned: lockout === 4,
    game: 'forever' as const,
    stats: [
      { value: '6 of 8', label: 'Barrow Deeps' },
      { value: '7 of 22', label: 'bosses down' },
      { value: '8:32 pm', label: 'Dec 29, PST' },
    ],
  }] : []),
  // Lockout 3 recap: shown from lockout 4 (Dec 29, 7:00 am PST). Onyxia kills from generated/forever-raids.json
  // as of Jan 1 (last-kill times, PST), plus the lockout 3 list in the Dec 25 curator log for goats whose
  // latest kill is now in lockout 4. Obzedatt Azz and Obzedatt Cake share one kill record (same time, same
  // count), and only Cake is on the roster, so the post names Cake and counts one goat.
  ...(lockout >= 4 ? [{
    id: 'forever-lockout-3',
    title: 'The third lockout: Onyxia, thirteen times',
    date: '2026-12-29',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "The third lockout ended Tuesday, Dec 29, at 7:00 am PST. Onyxia died thirteen times, once per goat. Clo Vis opened it on Dec 22, Alder Stormhide followed that morning, and Mully Midrange, Fillibuster Picklelord, Krazykiller Forever, and Torcula Sinus had theirs by Dec 25. Oom Athurman came on Dec 26, Ten Zion on Dec 28, and then a busy Monday evening: Obzedatt Cake at 5:22 pm, Turb Low at 6:15, and Bloolust Jadebreaker, Dunka Dunka, and Gar Jon together at 7:30. Eight of them were first kills. Barrow Deeps and Hyjal Summit had nothing new on record. Nobody reached 60 during the week, but Zen Fuzz is at 59 now, one level from a twentieth goat at the cap and a Hyjal group without borrowing anyone.",
    game: 'forever' as const,
    stats: [
      { value: '13', label: 'Onyxia kills' },
      { value: '6 → 14', label: 'goats with Onyxia' },
      { value: '19', label: 'goats at 60' },
    ],
  }] : []),
  // Lockout 2 recap: shown once lockout 3 starts (Dec 22, 7:00 am PST) and pinned through it. Onyxia kills
  // from generated/forever-raids.json (times converted to PST), Barrow Deeps from MANUAL_KILLS, dings from
  // auto-news.json and the roster as of Dec 22.
  ...(lockout >= 3 ? [{
    id: 'forever-lockout-2',
    title: 'The second lockout: six bosses down',
    date: '2026-12-22',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "The second lockout ended Tuesday, Dec 22, at 7:00 am PST. Barrow Deeps lost five of its eight bosses on Dec 17. Onyxia fell to six goats: Clo Vis and Mully Midrange on Dec 15, Torcula Sinus that evening, Obzedatt Azz on Dec 18, then Chieph Beef and Bloolust Jadebreaker on Dec 21. That's three new dragon slayers. Hyjal Summit is untouched. Krazykiller Forever, Alder Stormhide, Turb Low, Mobak Mohunt, and Za Kk reached 60, and Obzedatt Azz joined the roster already there, so lockout 3 starts with 19 goats at the cap, one short of a Hyjal group. Clo Vis killed Onyxia again at 8:16 am, an hour and sixteen minutes into it.",
    pinned: lockout === 3,
    game: 'forever' as const,
    stats: [
      { value: '6 of 22', label: 'bosses down' },
      { value: '3 → 6', label: 'goats with Onyxia' },
      { value: '13 → 19', label: 'goats at 60' },
    ],
  }] : []),
  // The first Barrow Deeps kills, entered by hand in MANUAL_KILLS (foreverRaids.ts): reported by the guild on
  // Dec 19 as Thursday, Dec 17. The kill sync has no record of them, so who was there isn't known. Pinned
  // for the rest of lockout 2 (to Dec 22, 7:00 am PST).
  {
    id: 'forever-barrow-deeps-five',
    title: 'Five down in Barrow Deeps',
    date: '2026-12-17',
    author: 'Billidan Stormrage',
    category: 'raid',
    summary: "On Thursday, Dec 17, the herd killed five of the eight Barrow Deeps bosses: Chillhowl, Khalith the Dreadspinner, Amethrax, Elder Tangleclaw, and the Well of Sorrow. These are the first kills outside Onyxia's Lair. The guild reported them on Dec 19. The kill sync hasn't picked them up, so the site doesn't know who was there or what order they fell in. Ravus and Darlissa are next on Blizzard's list, then Del'lynar Songwood and Sonya Darkhallow in the Seat of the Raven. Seventeen goats are at the cap now, three short of filling Hyjal Summit on their own.",
    pinned: lockout === 2,
    game: 'forever',
    stats: [
      { value: '5 of 8', label: 'Barrow Deeps' },
      { value: '6 of 22', label: 'bosses down' },
      { value: '17 of 20', label: 'Hyjal seats at 60' },
    ],
  },
  // Lockout 1 recap: only shown once the first reset has passed (Dec 15, 7:00 am PST). Facts from
  // generated/forever-raids.json and the roster as of Dec 15.
  ...(firstReset ? [{
    id: 'forever-lockout-1',
    title: 'Lockout 1: one dragon',
    date: '2026-12-15',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "The first lockout ended Tuesday, Dec 15, at 7:00 am PST. The herd's one kill was Onyxia: Torcula Sinus on the evening of Dec 10, then Clo Vis on Dec 12. Barrow Deeps and Hyjal Summit kept all 21 of their bosses. Bloolust Jadebreaker, Gar Jon, and Dunka Dunka reached 60 during the week, so lockout 2 starts with 13 goats at the cap, a full Barrow Deeps group and three to spare. Krazykiller Forever is at 59.",
    // Unpinned Dec 20: Barrow Deeps has kills now, and the post above has the pin.
    game: 'forever' as const,
    stats: [
      { value: '1 of 22', label: 'bosses down' },
      { value: '2', label: 'goats with a kill' },
      { value: '10 → 13', label: 'goats at 60' },
    ],
  }] : []),
  // Raid day: the site rebuilds hourly, so this post switches tense at the opening and gives up its pin
  // to the raid log and the automatic kill posts.
  raidsOpen
    ? {
        id: 'forever-raids-dec-9',
        title: 'The raids are open',
        date: '2026-12-09',
        author: 'Billidan Stormrage',
        category: 'raid',
        summary: "Barrow Deeps, Hyjal Summit, and Onyxia's Lair unlocked in WoW: Forever on Dec 9 at 3:00 pm PST. Ten goats were at the cap when the gate went up, exactly enough for Barrow Deeps. Krazykiller Forever was next, at 58. The first lockout ends Tuesday, Dec 15, at 7:00 am PST. Kills go in the raid log as the syncs find them.",
        game: 'forever',
        url: 'https://us.forums.blizzard.com/en/wow/t/world-of-warcraft-forever-raids-go-live-december-9/2437911',
        stats: [
          { value: '10', label: 'goats at 60 on opening day' },
          { value: '3', label: 'raids' },
          { value: 'Dec 15', label: 'first reset' },
        ],
      }
    : {
        id: 'forever-raids-dec-9',
        title: 'Raids open today at 3:00 pm PST',
        date: '2026-12-09',
        author: 'Billidan Stormrage',
        category: 'announcement',
        summary: "Barrow Deeps, Hyjal Summit, and Onyxia's Lair unlock in WoW: Forever today at 3:00 pm PST, in every region at once. Ten goats are at the cap, exactly enough for Barrow Deeps. Hyjal Summit takes 20, and Krazykiller Forever is next at 58. The first lockout ends Tuesday, Dec 15, at 7:00 am PST, so week one is five days and sixteen hours. Once the gate is up, the raid section below turns into the raid log.",
        pinned: true,
        game: 'forever',
        url: 'https://us.forums.blizzard.com/en/wow/t/world-of-warcraft-forever-raids-go-live-december-9/2437911',
        stats: [
          { value: '10', label: 'goats at 60' },
          { value: '10 of 10', label: 'Barrow Deeps seats' },
          { value: '3:00 pm', label: 'today, PST' },
        ],
      },
  {
    id: 'forever-first-60s',
    title: 'Seven goats at the summit',
    date: '2026-11-24',
    author: 'Billidan Stormrage',
    category: 'milestone',
    summary: 'Chieph Beef and Clo Vis reached level 60 first, on Nov 23. Mully Midrange followed on Nov 24, Torcula Sinus late on Nov 29, and Evil Zebra on Dec 5, after passing the pair who had been next for a week. That pair, Lia Valentine and Zet Blade, were the same level on 14 of 16 daily snapshots and arrived a few hours apart early on Dec 6, Lia first. Seven goats at the cap, seven stones on the cairn. Oom Athurman, who joined at 43 on Nov 27, is next at 57.',
    game: 'forever',
  },
  {
    id: 'forever-week-one',
    title: 'One week on the roster',
    date: '2026-11-28',
    author: 'Billidan Stormrage',
    category: 'milestone',
    summary: 'The roster sync took its first snapshot on Nov 21: 44 goats, nobody at 60. As of Nov 28 there are 46, and three of them are at the cap. The original 44 gained 153 levels between them. Dunka Dunka gained the most, 13. Oom Athurman and Ketchup Tom joined on Nov 27. Same mountain, more goats on it.',
    game: 'forever',
    stats: [
      { value: '44 → 46', label: 'goats' },
      { value: '0 → 3', label: 'at level 60' },
      { value: '+153', label: 'levels' },
    ],
  },
  {
    id: 'venomous-abyss-aotc',
    title: 'Ahead of the Curve: The Venomous Abyss',
    date: '2026-10-06',
    author: 'GM',
    category: 'raid',
    game: 'retail',
    summary: 'We cleared 8/8 Heroic in The Venomous Abyss. Mythic progression starts this week; sign up for raid nights in Discord.',
  },
  {
    id: 'wow-forever-plans',
    title: 'WoW: Forever survey results',
    date: '2026-10-09',
    author: 'Officer',
    category: 'announcement',
    game: 'forever',
    summary: '22 goats answered the interest survey. Shaman, Priest, and Druid came out on top.',
  },
  {
    id: 'recruitment-s2',
    title: 'Recruiting for Venomous Abyss Mythic',
    date: '2026-10-01',
    author: 'Officer',
    category: 'recruitment',
    game: 'retail',
    summary: 'With AOTC in the bag, we\'re recruiting all classes and roles for Mythic progression in The Venomous Abyss.',
  },
];

// Automatic posts a hand-written one already covers, better. The Dec 30 kill post counts Sonya as "1 of 8",
// since the sync can't see the five Barrow Deeps kills entered by hand; 'forever-sonya-darkhallow' replaces it.
const COVERED = new Set(['forever-raid-2026-12-30-barrow-deeps-1']);

// Manual + automatic posts, newest first
export const allNews: NewsPost[] = [...news, ...(autoNews as NewsPost[]).filter(p => !COVERED.has(p.id))].sort((a, b) =>
  b.date.localeCompare(a.date),
);

// Upcoming events
export interface GuildEvent {
  title: string;
  date: string;
  time: string;
  description: string;
  type: 'raid' | 'social' | 'meeting' | 'other';
}

export const upcomingEvents: GuildEvent[] = [
  {
    title: 'WoW: Forever raid reset',
    date: '2027-01-05',
    time: '7:00 AM PST',
    description: 'Lockout 4 ends. Ravus and Darlissa are still next on the list.',
    type: 'raid',
  },
  {
    title: 'WoW: Forever raid reset',
    date: '2026-12-29',
    time: '7:00 AM PST',
    description: 'Lockout 3 ends. Ravus and Darlissa are next in Barrow Deeps.',
    type: 'raid',
  },
  {
    title: 'WoW: Forever raid reset',
    date: '2026-12-22',
    time: '7:00 AM PST',
    description: 'Lockout 2 ends. The first full week, seven days this time.',
    type: 'raid',
  },
  {
    title: 'First WoW: Forever raid reset',
    date: '2026-12-15',
    time: '7:00 AM PST',
    description: 'The short first lockout ends. Raids reset every Tuesday at this time from here on.',
    type: 'raid',
  },
  {
    title: 'WoW: Forever raids unlock',
    date: '2026-12-09',
    time: '3:00 PM PST',
    description: "Barrow Deeps, Hyjal Summit, and Onyxia's Lair open in WoW: Forever, in every region at once.",
    type: 'raid',
  },
  {
    title: 'Midnight: Echoes of the Worldcore Launches',
    date: '2026-12-01',
    time: 'Patch day',
    description: 'The new content update arrives, with Talebound and a return to Dornogal.',
    type: 'other',
  },
];
