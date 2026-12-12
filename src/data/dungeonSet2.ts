// The ".5 quest": the four-stage chain that turns a class's Tier 0 dungeon set (Dungeon Set 1) into
// Tier 0.5 (Dungeon Set 2). Quest steps, costs and the class-specific amulet bosses come from Method's
// WoW: Forever guide (Dec 7, 2026), the only full Forever source we could read; Forever may differ in
// places it doesn't cover. Each stage hands in its Tier 0 pieces and needs the stages before it, so one
// equipped Tier 0.5 piece proves that stage and every earlier one are done.

import type { GearView } from './foreverGear';

export const DS2_SOURCE =
  'https://www.method.gg/wow-forever/dungeon-tier-sets-and-full-tier-dungeon-set-quest-chain-guide-in-wow-forever';

type Cls = 'warrior' | 'paladin' | 'hunter' | 'rogue' | 'priest' | 'shaman' | 'mage' | 'warlock' | 'druid';

/** Set names, as the gear sync reports them. Matched case-insensitively on these words. */
const SETS: Record<Cls, { t0: string; t05: string; t0Match: string; t05Match: string }> = {
  warrior: { t0: 'Battlegear of Valor', t05: 'Battlegear of Heroism', t0Match: 'valor', t05Match: 'heroism' },
  paladin: { t0: 'Lightforge Armor', t05: 'Soulforge Armor', t0Match: 'lightforge', t05Match: 'soulforge' },
  hunter: { t0: 'Beaststalker Armor', t05: 'Beastmaster Armor', t0Match: 'beaststalker', t05Match: 'beastmaster' },
  rogue: { t0: 'Shadowcraft Armor', t05: 'Darkmantle Armor', t0Match: 'shadowcraft', t05Match: 'darkmantle' },
  priest: { t0: 'Vestments of the Devout', t05: 'Vestments of the Virtuous', t0Match: 'devout', t05Match: 'virtuous' },
  shaman: { t0: 'The Elements', t05: 'The Five Thunders', t0Match: 'elements', t05Match: 'five thunders' },
  mage: { t0: "Magister's Regalia", t05: "Sorcerer's Regalia", t0Match: 'magister', t05Match: 'sorcerer' },
  warlock: { t0: 'Dreadmist Raiment', t05: 'Deathmist Raiment', t0Match: 'dreadmist', t05Match: 'deathmist' },
  druid: { t0: 'Wildheart Raiment', t05: 'Feralheart Raiment', t0Match: 'wildheart', t05Match: 'feralheart' },
};

/** The four summoned bosses of stage 4, each needing a component fetched from the world first. */
type BossKey = 'jarien' | 'kormok' | 'mor' | 'isalien';
export interface Summon {
  boss: string;
  where: string;
  component: string;
  componentWhere: string;
}
const SUMMONS: Record<BossKey, Summon> = {
  jarien: { boss: 'Jarien and Sothos', where: "Stratholme, Balnazzar's room", component: 'Brilliant Sword of Zealotry', componentWhere: "Tyr's Hand, Eastern Plaguelands" },
  kormok: { boss: 'Kormok', where: "Scholomance, Ras Frostwhisper's room", component: 'Soul Ashes of the Banished', componentWhere: 'Purgation Isle, Hillsbrad Foothills' },
  mor: { boss: 'Mor Grayhoof', where: "Lower Blackrock Spire, War Master Voone's room", component: 'Druidical Remains', componentWhere: "Hive'Regal, Silithus" },
  isalien: { boss: 'Isalien', where: "Dire Maul East, Alzzin the Wildshaper's room", component: 'Starbreeze Village Relic', componentWhere: 'Frostwhisper Gorge, Winterspring' },
};
/** Which boss gives each half of Lord Valthalak's amulet, by class: [left, right]. */
const AMULET: Record<Cls, [BossKey, BossKey]> = {
  hunter: ['jarien', 'kormok'],
  rogue: ['jarien', 'isalien'],
  paladin: ['kormok', 'mor'],
  priest: ['kormok', 'jarien'],
  shaman: ['kormok', 'mor'],
  warrior: ['mor', 'isalien'],
  mage: ['mor', 'jarien'],
  warlock: ['isalien', 'kormok'],
  druid: ['isalien', 'mor'],
};

export interface Stage {
  n: 1 | 2 | 3 | 4;
  pieces: string; // "Belt and gloves"
  slots: string[]; // gear slots, as the sync names them
  gold: string;
  needs?: string; // reputation or level gate
  steps: string[];
}

export function stagesFor(cls: Cls, faction: 'ALLIANCE' | 'HORDE' | undefined): Stage[] {
  const [left, right] = AMULET[cls].map(k => SUMMONS[k]);
  const giver =
    faction === 'HORDE' ? 'Mokvar in Orgrimmar' : faction === 'ALLIANCE' ? 'Deliana in Ironforge' : 'Deliana in Ironforge (Alliance) or Mokvar in Orgrimmar (Horde)';
  const samples =
    faction === 'HORDE'
      ? '15 Silithus Venom Samples from scorpids and spiders in Silithus.'
      : faction === 'ALLIANCE'
        ? '15 Winterspring Blood Samples from frostsabers and other beasts in Winterspring.'
        : 'Alliance: 15 Winterspring Blood Samples. Horde: 15 Silithus Venom Samples.';
  return [
    {
      n: 1, pieces: 'Bracers', slots: ['WRIST'], gold: '20g', needs: 'Level 58',
      steps: [
        `An Earnest Proposition, from ${giver}.`,
        samples,
        'Hand in the Tier 0 bracers.',
      ],
    },
    {
      n: 2, pieces: 'Belt and gloves', slots: ['WAIST', 'HANDS'], gold: 'About 150g',
      steps: [
        'Mux Manascrambler in Gadgetzan builds an Ectoplasmic Distiller: a Delicate Arcanite Converter, 4 Greater Eternal Essence, 10 Stonescale Oil, 25 Volcanic Ash and 40g.',
        '12 ectoplasm each from Eastern Plaguelands, Winterspring and Silithus. The distiller burns Goblin Rocket Fuel, so bring 8 or so.',
        'Magma Lord Bokk in Burning Steppes for a Magma Core, and a Fel Elemental Rod from Vi\'el in Winterspring for 40g.',
        'Hand in the Tier 0 belt and gloves.',
      ],
    },
    {
      n: 3, pieces: 'Boots, legs and shoulders', slots: ['FEET', 'LEGS', 'SHOULDER'], gold: 'About 300–350g', needs: 'Honored with the Argent Dawn',
      steps: [
        'Anthion Harmon at the Stratholme entrance. Save Ysida by killing Baron Rivendare inside 45 minutes.',
        'For Anthion: 20 Enchanted Leather, 3 Mooncloth, 3 Dark Iron Bars and 4 Cured Rugged Hide.',
        "Dire Maul: the Crescent Key, 25 Ogre Warbeads and a Jeering Spectre's Essence, plus 4 Dark Runes and 8 Large Brilliant Shards for Falrin Treeshaper.",
        'Plant the Banner of Provocation in the Ring of Law, Blackrock Depths, and beat Theldren.',
        'Hand in the Tier 0 boots, legs and shoulders.',
      ],
    },
    {
      n: 4, pieces: 'Helm and chest', slots: ['HEAD', 'CHEST'], gold: 'About 150g', needs: 'Honored with the Argent Dawn',
      steps: [
        'Bodley, outside Blackrock Spire. He only shows up through the Extra-Dimensional Ghost Revealer.',
        'Three Kings of Flame: Lord Incendius in Blackrock Depths, Pyroguard Emberseer in Upper Blackrock Spire, and Executor Asharell in a Burning Steppes cave, which takes five players. A Hallowed Brazier from an Argent Dawn quartermaster, 120g.',
        `Left half of the amulet: ${left.component} from ${left.componentWhere}, then summon ${left.boss} in ${left.where}.`,
        '20 Bloodkelp from the naga on Alcaz Island. They are elite.',
        `Right half: ${right.component} from ${right.componentWhere}, then summon ${right.boss} in ${right.where}.`,
        '40 Blackrock Bracers from the orcs in Blackrock Spire, and a Flask of Supreme Power.',
        "Summon Lord Valthalak in The Beast's room, Upper Blackrock Spire.",
        'Hand in the Tier 0 helm and chest.',
      ],
    },
  ];
}

export type PieceState = 't05' | 't0' | 'other' | 'empty';

export interface Ds2Progress {
  t0: string;
  t05: string;
  stages: Stage[];
  done: number; // stages completed, 0-4
  amulet: [Summon, Summon];
  slots: Record<string, { state: PieceState; item: GearView['bySlot'][string] | null }>;
  t0Worn: number;
}

export function ds2Progress(cls: string | null, faction: 'ALLIANCE' | 'HORDE' | undefined, gear: GearView): Ds2Progress | null {
  if (!cls || !(cls in SETS)) return null;
  const c = cls as Cls;
  const set = SETS[c];
  const setName = new Map(gear.sets.map(s => [s.id, s.name.toLowerCase()]));
  const stages = stagesFor(c, faction);
  const slots: Ds2Progress['slots'] = {};
  for (const slot of stages.flatMap(s => s.slots)) {
    const item = gear.bySlot[slot] ?? null;
    const name = item?.setId != null ? setName.get(item.setId) ?? '' : '';
    const state: PieceState = !item ? 'empty' : name.includes(set.t05Match) ? 't05' : name.includes(set.t0Match) ? 't0' : 'other';
    slots[slot] = { state, item };
  }
  // The latest stage with an upgraded piece on; everything before it had to be done first
  const done = stages.reduce((d, s) => (s.slots.some(x => slots[x].state === 't05') ? s.n : d), 0);
  return {
    t0: set.t0,
    t05: set.t05,
    stages,
    done,
    amulet: AMULET[c].map(k => SUMMONS[k]) as [Summon, Summon],
    slots,
    t0Worn: Object.values(slots).filter(s => s.state === 't0').length,
  };
}
