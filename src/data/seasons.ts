// Seasonal touches for the pixel sky. Checked at build time; the site rebuilds every day.

// Winter Veil in WoW: Forever. The Dec 17 hotfixes are the first Blizzard post to show it running
// (Winter Revelers, Winter Hats). Blizzard hasn't posted an end date, so `until` is ours: the hats come
// off after New Year's. Move it if a post says otherwise.
export const WINTER_VEIL = { from: '2026-12-17', until: '2027-01-02' };

const day = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const isWinterVeil = (now = Date.now()) => day(now) >= WINTER_VEIL.from && day(now) <= WINTER_VEIL.until;

// Christmas morning: from Dec 25 to the end of Winter Veil, a few wrapped boxes sit by the summit tree.
// Ours, not Blizzard's.
export const isGiftDay = (now = Date.now()) => isWinterVeil(now) && day(now) >= '2026-12-25';
