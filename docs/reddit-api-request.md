# Reddit Data API access request

Text for Reddit's Data Access Request (support.reddithelp.com, Submit a request). Self-service app creation
at reddit.com/prefs/apps returns "max clients reached", so access has to be requested. Once approved, add
the client ID and secret as the `REDDIT_CLIENT_ID` and `REDDIT_CLIENT_SECRET` repo secrets; the Reddit step
in `.github/workflows/site-curator.yml` picks them up with no code changes.

---

**Use type:** Developer, non-commercial

**What it is:** A website for a small World of Warcraft guild. It has a page of gameplay tips for WoW:
Forever, written by an automated assistant and checked by the guild's maintainer before publishing.

**What it reads:** Posts and top comments from r/wowforever (top, hot and new listings, plus keyword
searches like "guide", "hotfix", "route"). It also reads posts mentioning "WoW Forever" in r/classicwow and
r/wow. Read-only. It never posts, votes or messages.

**Volume:** 4 runs a day, about 80 requests per run (about 320 a day). Requests are spaced 700 ms apart to
stay well under the rate limit. App-only OAuth (client credentials), with a descriptive user agent.

**Data handling:** The site only summarizes what commenters found, in its own words, and every summary
links to the original Reddit thread or comment so readers go to Reddit for the discussion. Comments are
never quoted or republished, and usernames are never shown. Usernames are discarded when the data is
fetched and never stored. The collected data is kept only for the duration of each run and is not
committed, shared or resold. No data is used to train AI models.

**Source code:** https://github.com/ZAlfonse/goatguild.gg (the Reddit reader is
`scripts/fetch-reddit.mjs`)
