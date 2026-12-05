// The WoW: Forever raid team. For now it's everyone at the level cap, in the order they got there.
// To pick the team by hand later, list names in PICKED; anyone listed who isn't on the roster is skipped.
import { foreverRoster as r, classKey } from './foreverRoster';
import { herdBis } from './foreverGear';

const PICKED: string[] | null = null;

export interface Raider {
  name: string;
  slug?: string;
  classId: number | null;
  cls: string | null;
  level: number;
  /** When they reached the cap: an ISO time or a YYYY-MM-DD day, null when unknown */
  since: string | null;
  bis: { have: number; alt: number; total: number; title: string } | null;
}

const bisByName = new Map(herdBis().map(x => [x.name, x.bis]));
const byName = new Map((r?.members ?? []).map(m => [m.name, m]));

const names = PICKED ?? (r?.summit ?? []).map(s => s.name);
const sinceOf = new Map((r?.summit ?? []).map(s => [s.name, s.at ?? s.day]));

export const raidTeam: Raider[] = names
  .map(name => byName.get(name))
  .filter(m => m != null)
  .map(m => {
    const b = bisByName.get(m.name);
    return {
      name: m.name,
      slug: m.slug,
      classId: m.classId,
      cls: classKey(m.classId),
      level: m.level,
      since: sinceOf.get(m.name) ?? null,
      bis: b ? { have: b.have, alt: b.alt, total: b.total, title: b.title } : null,
    };
  });

export const raidTeamPickedByHand = PICKED != null;
