# Site Curator Log

Newest entries at the bottom. One short entry per PR: date, what changed, why.

## 2026-11-22
- Changed the homepage signup button date from Oct 13 to Nov 24 (the next regular Tuesday raid). Replaced the October Upcoming Events with that raid night and the Dec 1 *Echoes of the Worldcore* patch day (from a blue post).
- ScheduleTable now hides past events and shows a fallback line when none are left. Fixed event dates showing a day early because of UTC parsing. The signup button leaves the date off once `nextRaidDate` has passed.
- Why: the dates had been stale since mid-October. Left alone on purpose: anniversary theming, Thursday Nov 26 (Thanksgiving, attendance unknown). Mythic progress is still 0/8 on Raider.io, so there's no milestone to post.

## 2026-11-23
- Added a "Near the summit" card (`SummitWatch.astro`) at the top of the homepage Climb to 60 section. It's an inline SVG mountain with every goat within 10 levels of the cap placed on the ridge by level in their class color, plus a list showing how many levels each has left. The headline is built from the data ("Nobody at 60 yet. 3 goats are 3 levels short." today). Once someone hits 60 it switches to a count of goats at the summit.
- Added a "Where the herd is" level-bracket chart to the top of `/wow-forever` (1–9 through 50–59, with 60 in its own gold column).
- Why: Chieph Beef, Clo Vis, and Mully Midrange are all at 57, so the first 60 is close. Retail is unchanged: the 3/9 Mythic shown on Raider.io is last season's Midnight S1, and there are no new kills. Possible next steps: a pinned Goat Bot post when the first goat reaches 60. Holiday and anniversary theming are still untouched.

## 2026-11-24
- Pinned a Goat Bot milestone post, "First goats at the summit": Chieph Beef and Clo Vis are at 60 (hand-confirmed in `confirmedAtMax`; the Blizzard snapshot still says 59), and Mully Midrange is next at 57.
- `ParallaxSky.astro` has two new props. `snow` adds two layers of slow, stepped pixel snowfall at different parallax depths (on for both heroes, for the season). `flag` plants a small two-frame gold banner on the goat's peak (homepage only, for the first 60s). Both stop under `prefers-reduced-motion`. Snow flakes are generated after the clouds so the existing scene doesn't shift.
- Why: the first goats reached the cap, and the homepage news column was all October retail posts. Retail is unchanged: Raider.io last crawled Nov 17 and has no new kills. Possible next steps: turn the snow off or swap the theme after the season. Remove names from `confirmedAtMax` once the API catches up. A December 1 patch-day touch. Thanksgiving was left alone.

## 2026-11-24 (second run)
- Added "The daily climb" (`DailyClimb.astro`) to `/wow-forever`, under "Where the herd is". It has one column per day for levels the herd gained, built from the daily `history` snapshots. A small gold pixel flag marks days when someone reached 60. Today's column is striped and labeled "so far". Next to it is a log of the last 4 days with the top 3 climbers and who reached the cap. `foreverRoster.ts` now exports `daily` (per-day gains, goats, top climbers, cap arrivals).
- Fixed the pinned "First goats at the summit" post. It said Mully Midrange was at 57, but the snapshot has shown 58 since Nov 23.
- Why: the day's hero and news work had already shipped, so this one adds data the site wasn't showing yet: the pace of the climb (+33 Nov 22, +28 Nov 23). Retail is unchanged. Possible next steps: when Mully reaches 60, unpin or update the summit post. Patch-day touch for Dec 1.

## 2026-11-24 (third run)
- Added a "Summit register" (`SummitRegister.astro`) to the top of the `/wow-forever` sidebar. It's a gold-edged logbook with a small pixel ledger-and-flag icon, listing every goat at 60 in the order they arrived (from level-up activity, falling back to the daily snapshots). Goats who arrived in the same sync share a line number. Under it, a "Next to sign" list of goats within 3 levels of the cap.
- Added a "From Blizzard" section to `/wow-forever` with the 4 latest Forever blue posts, above the survey archive. Until now the roster page had no news.
- Emptied `confirmedAtMax`: the Blizzard snapshot now reports Chieph Beef and Clo Vis at 60 itself.
- Updated the pinned summit post: Mully Midrange is at 59 as of Nov 24, not 58.
- Why: Mully went from 58 to 59 after the second run, and the API caught up on the first two 60s. Retail is unchanged: Raider.io crawled Nov 24 with no new kills. Possible next steps: when Mully reaches 60, update or unpin the summit post (the register fills in automatically). Patch-day touch for Dec 1.

## 2026-11-25
- Added a summit roll call to the homepage hero, under the description: a small pixel flag, "At level 60", and every goat at the cap in class colors (Chieph Beef / Clo Vis / Mully Midrange today). It's built from the roster, so new 60s show up on their own.
- The "Near the summit" headline now names who's next once someone is at the cap ("3 goats at the summit. Lia Valentine and Zet Blade are next, 5 levels short.").
- The Summit register's "Next to sign" list now shows the three closest goats below the cap at any distance. Before, it only counted goats within 3 levels, so it went empty once Mully reached 60.
- Renamed the pinned post to "Three goats at the summit" and updated it: Mully Midrange reached 60 on Nov 24, and Zet Blade and Lia Valentine are next at 55.
- Why: Mully reached 60 overnight, so the first three are all at the cap. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. Thanksgiving (Nov 26) was left alone again. Possible next steps: unpin the summit post once the next wave arrives or it goes stale. Patch-day touch for Dec 1.

## 2026-11-25 (second run)
- Added "Survey vs. the herd" (`ClassMix.astro`) to `/wow-forever`, under "The daily climb". It has one row per class with a class sprite and a pixel bar for characters on the roster. A gold notch on the same bar marks how many pre-launch survey picks that class got. Wider screens also get columns for survey picks, average level, and the highest goat of each class. The headline is built from the data: "The survey picked Shaman. The herd rolled Priest." The survey data was only shown in the collapsed archive before.
- Recent activity now shows achievements (exploration, Spelunker) in `goat-moon` instead of purple, since purple is off-palette.
- Updated the pinned summit post. Lia Valentine reached 56 after the morning run, so she's next on her own, with Zet Blade at 55.
- Why: the morning run already covered the hero and summit, so this run adds a different angle: what the herd actually rolled. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. Possible next steps: unpin the summit post when the next goat reaches 60. Patch-day touch for Dec 1. `ClassRoster.astro` (retail Midnight comp) is unused and could be retired or reworked.

## 2026-11-26
- Added "Who's around" (`HerdPasture.astro`) to the homepage, under the Climb to 60 panel. It's a small pixel pasture at night (fence, hay bale, moon) with a class goat for every character that logged in on the day of the last sync (Eastern time). The list beside it names them, and an "Out to pasture" list shows goats not seen in 5+ days with their last login. The headline is built from the data and names the holiday on Thanksgiving, Christmas, and New Year's Day ("19 goats logged in on Thanksgiving. 11 levels gained so far today."). This is the first use of `lastLogin` outside the roster table.
- Updated the pinned summit post: Lia Valentine is at 57, Zet Blade at 56, Torcula Sinus at 55, as of Nov 26.
- Why: it's Thanksgiving, and 19 goats logged in anyway, which is a better holiday touch than decorations. It's also a new angle: who is around, not only how high they are. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. Possible next steps: unpin the summit post when the next goat reaches 60 (Lia is 3 levels short). Patch-day touch for Dec 1. Retire or rework the unused `ClassRoster.astro`.

## 2026-11-27
- Added climb trails (`ClimbTrail.astro`): a small stepped strip of class-colored columns, one per day of the week, with height set by the levels gained that day. All trails share one scale (the best single day by anyone this week). They appear next to the "+N" in the `/wow-forever` roster table's "This week" column, in the roster page's Top climbers list, and in the homepage Top climbers list. Each trail has a per-day breakdown in its tooltip and aria-label. `foreverRoster.ts` now exports a `trail` for each member and `trailMax`.
- Updated the pinned summit post: Zet Blade and Lia Valentine are tied at 57, and Torcula Sinus is at 56, as of Nov 27.
- Why: there were no new 60s today. Instead of adding another standalone chart, this puts the week's pace on every goat's own row, so steady climbers and one-big-day climbers look different. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. The Dec 1 patch is a retail update, so it got no Forever theming. Possible next steps: unpin or rewrite the summit post when the fourth goat reaches 60. Retire the unused `ClassRoster.astro`. Turn the snow off after the season.

## 2026-11-28
- Added a "One week on the roster" post (Billidan Stormrage). It covers the first week of daily snapshots, Nov 21 to Nov 28: 44 → 46 goats, 0 → 3 at 60, +153 levels for the original 44, Dunka Dunka gained the most (+13), and Oom Athurman and Ketchup Tom joined on Nov 27. `NewsPost` has a new optional `stats` field, which `NewsCard` renders as a row of small inset stat tiles.
- The homepage Guild News column now shows only Forever posts. October's retail posts (AOTC, Mythic recruiting) moved to a new collapsed "Retail news" row in the Retail section. `NewsPost.game` and the `newsGame()` helper decide where a post goes. Auto posts with a `forever-` id count as Forever, and everything else (future boss kills) counts as retail.
- The hero has a "Next up at 57" line under the summit roll call, built from the roster. It shows only when 1–4 goats are tied for the highest level below the cap. Today that's Lia Valentine, Torcula Sinus, and Zet Blade.
- Updated the pinned summit post: Torcula Sinus reached 57, so it's a three-way tie as of Nov 28. The raid news tag used purple, so it's now horn brown with moon text.
- Fixed the mobile hero: with a fixed 78svh height and `overflow-hidden`, the Discord button was clipped on a 390×844 screen. Below `md` the hero now grows to fit its content (min 620px/78svh). Desktop sizing is unchanged.
- Why: no new 60s today, but the roster has a full week of snapshots now, and the homepage news column was still mostly October retail. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. Possible next steps: unpin or rewrite the summit post when the fourth goat reaches 60. Retire the unused `ClassRoster.astro`. Turn the snow off after the season.

## 2026-11-29
- Added "Climbing in step" (`RopeTeams.astro`) to the homepage, under "Who's around". It lists pairs of goats whose levels stayed within one of each other on every daily snapshot (at least 5 snapshots and 3 levels climbed). Each goat appears in one pair at most, and pairs are ranked by same-level days. Each pair has a small stepped pixel chart, one block per day in class colors, split in half on days they were level, with a gold line at the cap. Today: Chieph Beef and Clo Vis, Zet Blade and Lia Valentine, Alder Stormhide and Mobak Mohunt, Hobo Magemon and Mooney Blightbane. The copy says only what the numbers show, not that they group. `foreverRoster.ts` now exports `ropeTeams`.
- Updated the pinned summit post: Torcula Sinus is at 59, with Zet Blade and Lia Valentine at 58, as of Nov 29.
- Why: no new 60s today, and the snapshots show something the site wasn't showing: pairs leveling in lockstep (Zet and Lia were the same level on 7 of 9 days). I looked at a levels-by-hour chart and dropped it. Level-ups only show up in a few syncs a day (around 2, 6, 10, 14, 18, and 22 Eastern), so the chart would show the API's schedule, not the herd's. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. Possible next steps: unpin or rewrite the summit post when Torcula reaches 60. Retire the unused `ClassRoster.astro`. Turn the snow off after the season.

## 2026-11-30
- Added a summit cairn to `ParallaxSky.astro`: a new `cairn` prop (a list of colors) stacks 3x2 pixel stones into a small pyramid on level ground beside the goat, on the side it faces. Both heroes pass one stone per goat at 60 in class colors, in arrival order, bottom row first, so the cairn grows with each new 60. Today it has four stones. The flat summit only widens when there's a cairn, and the rest of the scene doesn't move. It's cropped out on narrow phones, the same as the goat.
- Arrival order now lives in `foreverRoster.ts` as `summit`. The Summit register, the hero cairns, and the homepage "At level 60" roll call all use it, so the roll call now lists goats in the order they arrived (Torcula Sinus last).
- Renamed the pinned post to "Four goats at the summit": Torcula Sinus reached 60 late on Nov 29, and Zet Blade and Lia Valentine are tied at 58 as of Nov 30. The post mentions the cairn.
- The "Where the herd is" headline on `/wow-forever` names tied brackets. It used to pick the first one ("10–19, 20–29, and 40–49 are tied at 9 goats each" today).
- Why: Torcula became the fourth goat at the cap overnight, and the hero flag had marked the first 60s since Nov 24 without counting them. Retail is unchanged: Raider.io last crawled Nov 24 and has no new kills. `ClassRoster.astro` is still unused and was left alone. Possible next steps: unpin the summit post once Zet and Lia arrive (the cairn and register keep count without it). Turn the snow off after the season.

## 2026-12-01
- Added "New to the herd" (`HerdGate.astro`) to the `/wow-forever` sidebar, under the Summit register. It has a small pixel gate icon and a stepped pixel hill of the roster size for each daily snapshot. The step turns gold with a "+N" on days goats joined (and would show "-N" if anyone left). Under it is every goat who joined after the first sync, with the date, the level they joined at, their current level, and the levels gained since. Today: 44 on Nov 21, 48 on Dec 1; Harvey Birdshaman and Tug Tumper joined Nov 30, Ketchup Tom (+10) and Oom Athurman (+4) joined Nov 27. `foreverRoster.ts` now exports `headcount` and `newcomers`.
- The homepage "goats leveling" tile shows "+4 since Nov 21", linking to the roster page.
- Retired the unused `ClassRoster.astro` and its only data source, `classComposition.ts` (the retail Midnight comp).
- Updated the pinned summit post: Zet Blade and Lia Valentine are still tied at 58 as of Dec 1.
- Why: there were no new 60s overnight, but two more goats joined. The site counted the herd without showing that it's growing. Retail is unchanged: Raider.io crawled Dec 1 and shows the same kills, and there are no boss-kill posts. The Dec 1 *Echoes of the Worldcore* patch is retail, so it got no Forever theming. Possible next steps: unpin the summit post once Zet and Lia arrive. Turn the snow off after the season. A December recap post on Dec 31 or Jan 1.

## 2026-12-02
- Added "Field notes" (`FieldNotes.astro`) to the homepage, under "Climbing in step". It's built from the achievements in the roster feed, which until now only showed up as single rows in Recent activity. It has a small folded-map icon and a stepped pixel trail with one column per day, where a flag in the goat's class color marks each zone explored that day. Below that is one tile per zone with who explored it and when (Riverglades, Tirisfal Glades, Shen'dralas, Moonglade, Thousand Needles, Mount Hyjal), plus an "Also earned" list for everything else (Spelunker, class titles, Journeyman Tailor). The headline is built from the data ("6 zones explored since Nov 23. 2 goats explored Moonglade."). The footnote says the feed only keeps the last 200 events, so it's a rolling window. `foreverRoster.ts` now exports `fieldNotes`, built from the full feed and not the 50-event slice.
- Updated the pinned summit post: Zet Blade and Lia Valentine have both been at 58 since Nov 29.
- Why: no new 60s overnight, and the last few runs were all about levels. This shows where the herd has been, not only how high it is. Mully Magix and De Bank joined, and the HerdGate panel picks them up on its own. Retail is unchanged: Raider.io crawled Dec 1 and has no new kills. The Dec 1 WoW: Forever hotfix (Stamina now gives 15 health per point) already shows in the blue posts. Possible next steps: unpin the summit post once Zet and Lia arrive. Turn the snow off after the season. A December recap on Dec 31 or Jan 1.
