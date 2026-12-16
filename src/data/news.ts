// Guild News and Announcements
// Hand-written posts live here. Boss kills and level-60 dings are added automatically
// to generated/auto-news.json by the daily job, and merged in `allNews` below.
import autoNews from './generated/auto-news.json';
import { RAIDS_OPEN, FIRST_RESET } from './foreverRaids';

const raidsOpen = Date.now() >= Date.parse(RAIDS_OPEN);
const firstReset = Date.now() >= FIRST_RESET;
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
  // Lockout 2, first day. Facts from generated/forever-raids.json, the roster, and auto-news as of Dec 16.
  // Kill times converted to PST (21:52 and 03:39 UTC). Shown once the first reset has passed.
  ...(firstReset ? [{
    id: 'forever-lockout-2-day-1',
    title: 'Lockout 2 opens with Onyxia, twice',
    date: '2026-12-16',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "Onyxia fell twice on the first day of lockout 2. Clo Vis and Mully Midrange had her at 1:52 pm PST on Dec 15, and Torcula Sinus again at 7:39 pm. Mully is the third goat with the kill. Krazykiller Forever reached 60 overnight, so 14 goats are at the cap, and Mobak Mohunt is next at 56. Blizzard cut health and damage on almost every Barrow Deeps and Hyjal Summit encounter from Dec 16. Those 21 bosses are a little weaker now and still untouched.",
    pinned: true,
    game: 'forever' as const,
    stats: [
      { value: '3', label: 'goats with Onyxia' },
      { value: '14', label: 'goats at 60' },
      { value: '0 of 21', label: 'Barrow Deeps and Hyjal bosses' },
    ],
  }] : []),
  // Lockout 1 recap: only shown once the first reset has passed (Dec 15, 7:00 am PST). Facts from
  // generated/forever-raids.json and the roster as of Dec 15.
  ...(firstReset ? [{
    id: 'forever-lockout-1',
    title: 'Lockout 1: one dragon',
    date: '2026-12-15',
    author: 'Billidan Stormrage',
    category: 'raid' as const,
    summary: "The first lockout ended Tuesday, Dec 15, at 7:00 am PST. The herd's one kill was Onyxia: Torcula Sinus on the evening of Dec 10, then Clo Vis on Dec 12. Barrow Deeps and Hyjal Summit kept all 21 of their bosses. Bloolust Jadebreaker, Gar Jon, and Dunka Dunka reached 60 during the week, so lockout 2 starts with 13 goats at the cap, a full Barrow Deeps group and three to spare. Krazykiller Forever is at 59.",
    pinned: false, // gave its pin to lockout 2 on Dec 16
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
    summary: '22 goats answered the interest survey. Shaman, Priest, and Druid came out on top. The full breakdown is archived at the bottom of the roster page.',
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

// Manual + automatic posts, newest first
export const allNews: NewsPost[] = [...news, ...(autoNews as NewsPost[])].sort((a, b) =>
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
