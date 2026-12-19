// Recent WoW: Forever class changes, hand-copied from Blizzard's posts and labeled by what they do to
// the player: buff, nerf, fix (a bug fixed, no balance intent) or change (neither better nor worse).
// Each goat's page shows the lines for its class, with lines for its active spec first when talents
// are known. Text follows Blizzard's wording. Add new batches at the top.

export type NoteKind = 'buff' | 'nerf' | 'fix' | 'change';

export interface PatchNote {
  kind: NoteKind;
  text: string;
  /** Talent tree as the Blizzard API names it (e.g. "Feral Combat"), when Blizzard filed it under a spec. */
  spec?: string;
}

export interface PatchBatch {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD, when Blizzard posted it
  url: string;
  /** Lines that apply to every class. */
  all?: PatchNote[];
  /** Lines per class key (warrior, paladin, ...). */
  classes: Partial<Record<string, PatchNote[]>>;
}

const HOTFIXES_DEC_18 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/29';
const HOTFIXES_DEC_17 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/28';
const HOTFIXES_DEC_16 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-16-2026/2403040/27';
const RAID_ADJ_DEC_16 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302';
const HOTFIXES_DEC_15 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-15-2026/2403040/26';
const HOTFIXES_DEC_14 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-14-2026/2403040/25';
const HOTFIXES_DEC_11 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-11-2026/2403040/24';
const HOTFIXES_DEC_10 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-10-2026/2403040';
const HOTFIXES_DEC_9 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-9-2026/2403040';
const HOTFIXES_DEC_8 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-8-2026/2403040';
const HOTFIXES_DEC_7 = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-7-2026/2403040';
const HOTFIXES = 'https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-3-2026/2403040';

export const patchBatches: PatchBatch[] = [
  {
    // Posted the evening of Dec 18 PST, in the same thread as Dec 17.
    id: 'hotfix-dec-18',
    title: 'Hotfixes, December 18',
    date: '2026-12-18',
    url: HOTFIXES_DEC_18,
    all: [
      { kind: 'change', text: 'Camping buffs are no longer lost to a similar buff. The camping buff drops to 0 while the other buff is active, at any rank, and returns when it expires or is cancelled.' },
      { kind: 'fix', text: 'Barrow Deeps: players no longer get stuck in combat in the Seat of the Raven after Sonya Darkhallow, and the Cache of the Wardens is no longer locked on spawn and can be looted by everyone in the encounter.' },
      { kind: 'fix', text: 'Creature-specific Attack Power set bonuses now also apply to Ranged Attack Power.' },
      { kind: 'fix', text: 'Blackmaw Hold: the quest item for "The Reliquary of Tyr" can be looted by several players in a party. Maraudon: Shadowshard Fragments drop for everyone in the group. Player spells no longer misbehave in Gadgetzan. The Winter Wonderform works again.' },
    ],
    classes: {
      warrior: [
        { kind: 'fix', text: 'Iron Will now reduces the duration of fears and stuns as intended.' },
      ],
      paladin: [
        { kind: 'fix', text: 'Paladins who missed apprentice riding after their level 40 class quest can train it free from Lord Grayson Shadowbreaker (Stormwind Cathedral) or Danitha Morr (Bandarion Keep, Forsaken Paladins).' },
      ],
      warlock: [
        { kind: 'fix', text: 'Warlocks who missed apprentice riding after their level 40 class quest can train it free from Ursula Deline (the Slaughtered Lamb, Stormwind) or Zevrost (Cleft of Shadow, Orgrimmar).' },
      ],
    },
  },
  {
    // Posted the evening of Dec 17 PST.
    id: 'hotfix-dec-17',
    title: 'Hotfixes, December 17',
    date: '2026-12-17',
    url: HOTFIXES_DEC_17,
    all: [
      { kind: 'change', text: 'Barrow Deeps: a ghostly Fallen Warden near the Winterspring entrance teleports dead players to the Mount Hyjal entrance.' },
      { kind: 'fix', text: "Barrow Deeps: Del'lynar Songwood and Sonya Darkhallow now count toward Conquerer of the Deeps." },
      { kind: 'change', text: "Hyjal Summit: healing Ala'ro starts the Elder Minderel encounter. The Council of Thorns resets when you leave the Emerald Antechamber, and Anara Chillwind when you leave her encounter space." },
      { kind: 'nerf', text: "Hyjal Summit: yesterday's change to Nythus's Crushing Brambles damage is reverted, since it didn't work as intended." },
      { kind: 'buff', text: 'Herb nodes give twice as many herbs on average (not scarce, zone-specific, or quest herbs). High-level herbs, Gromsblood through Black Lotus, have a 1-3% chance to hold a bonus Black Lotus.' },
      { kind: 'change', text: 'Enemies drop mana potions twice as often, and food somewhat less often. Several cooking recipes sell for 5 silver and are no longer Bind on Pickup, as is Enchant Bracer - Agility.' },
      { kind: 'fix', text: 'Darkmoon Card: Heroism no longer gets its bonus activation chance in cities and strongholds all the time.' },
      { kind: 'change', text: 'Venomhide Ravasaur no longer needs Raptor Riding and has a 3-second cast. Red and Green Winter Hats are cosmetic, so every class can wear them. Winter Revelers no longer turn human when slain.' },
    ],
    classes: {
      mage: [
        { kind: 'fix', spec: 'Arcane', text: 'Arcane Wrath now benefits from the Gnome racial Eureka! and from Arcane Subtlety. Counterspell benefits from Arcane Subtlety.' },
      ],
      warlock: [
        { kind: 'nerf', text: "Rain of Fire's channel no longer benefits from Haste." },
      ],
      druid: [
        { kind: 'nerf', text: 'Leader of the Pack and Moonkin Aura no longer stack with the Camp Chair camping buff.' },
      ],
    },
  },
  {
    // The Dec 16 raid adjustments, encounter by encounter, posted the evening of Dec 16 PST.
    id: 'hotfix-dec-16',
    title: 'Hotfixes, December 16',
    date: '2026-12-16',
    url: HOTFIXES_DEC_16,
    all: [
      { kind: 'nerf', text: "Barrow Deeps: trash has 15% less health and 10% less melee damage. Every encounter loses health and damage, Ravus and Darlissa most (40%). Sonya Darkhallow's Fan of Knives comes 5 seconds later over a smaller area, and Deepening Shadows does half the damage." },
      { kind: 'change', text: 'Barrow Deeps: Crystal Revenants are immune to crowd control. Hungering Felhounds can no longer be Subjugated or Feared, and subjugated Legashi Satyrs deal less damage.' },
      { kind: 'nerf', text: "Hyjal Summit: trash has 15% less health and 10% less melee damage. Every encounter loses health and damage, The Wild King 40% of his health (the post first said 60%, a typo corrected on Dec 17). Kathris's Fragmented Souls have 80% less health. Anara Chillwind's Lunar Mark hits 3 targets." },
      { kind: 'change', text: "Hyjal Summit: Lady Starsong's Astral Influence, Starsurge, and Arcane Wrath on the Council of Thorns can no longer be avoided by breaking line of sight." },
      { kind: 'nerf', text: "Onyxia's Lair: Onyxia has 33% less health, and her Lair Guards and Whelps 30% less." },
      { kind: 'change', text: 'Snowballs no longer trigger other effects, except holiday cheer. Hyjal Berries drop from Hyjal Bears and Deadwood Furbolgs.' },
      { kind: 'fix', text: 'Western Plaguelands: several fixes to "In Dreams", including when Taelan and Tirion despawn.' },
    ],
    classes: {
      warrior: [
        { kind: 'fix', spec: 'Fury', text: 'The Enrage talent now gives the right damage increase after being critically hit.' },
      ],
    },
  },
  {
    // Posted the evening of Dec 15 PST, for the next day.
    id: 'raid-adj-dec-16',
    title: 'Raid adjustments, December 16',
    date: '2026-12-16',
    url: RAID_ADJ_DEC_16,
    all: [
      { kind: 'nerf', text: 'Barrow Deeps and Hyjal Summit: further cuts to the health and damage of almost every encounter, aiming for the difficulty of an opening raid tier. Umbrinoth, an optional encounter, is not changed.' },
      { kind: 'change', text: 'Blizzard is discussing targeted changes to how many consumables and materials are available, with more on the January WoW: Forever Podcast.' },
    ],
    classes: {},
  },
  {
    id: 'hotfix-dec-15',
    title: 'Hotfixes, December 15',
    date: '2026-12-15',
    url: HOTFIXES_DEC_15,
    all: [
      { kind: 'nerf', text: 'Barrow Deeps: trash has 15% less health. Less damage from Chillhowl\'s Stalagmite Upheaval, Khalith the Dreadspinner\'s Ruinous Blight, Elder Tangleclaw\'s Flame Nova, and the Well of Sorrow\'s Power Overwhelming.' },
      { kind: 'fix', text: "Barrow Deeps: Elder Tangleclaw no longer resets mid-fight, Del'lynar Songwood's encounter ends as it should, and Khalith's Coiled Gallows behaves when Paralyzing Venom is broken early." },
      { kind: 'nerf', text: "Hyjal Summit: trash has 15% less health. Bandalar's Thorns Aura, the Ancient of Decay's Mycosis, Gharalis's Boiling Scream, and The Wild King's Dreamfall hit less hard. Kathris the Haunted's Fragmented Souls and The Wild King's Wild Spirits have less health. Anara Chillwind's Lunar Mark hits 4 targets (was 5)." },
      { kind: 'change', text: "Shaper's Terrace: Snowtalon, Cinder, Bolt, and Vitrix drop Tarnished Undermine Reals." },
      { kind: 'change', text: "Silverpine Forest: enemies in Beren's Peril respawn more slowly." },
      { kind: 'fix', text: 'The 4-piece bonuses for Rock Sentinel Slicer, Matron\'s Call, and Spirit of Eskhandar now activate.' },
      { kind: 'fix', text: '"The Wild King Must Die" now gives a reward. If you already finished it, Rix Xizzix in Booty Bay has it.' },
    ],
    classes: {
      paladin: [
        { kind: 'buff', spec: 'Holy', text: "Holy Shock's base healing doubled, and Oath of Light's bonus to it is 74% higher. Flash of Light's bonus doubled." },
        { kind: 'buff', spec: 'Holy', text: 'Oath of Light costs no mana. Infusion of Light has no charges: Holy Light is 1 second faster for the full 15 seconds.' },
        { kind: 'buff', spec: 'Holy', text: "Illumination refunds 70% (was 50%), and Light's Vigil costs 20% less mana." },
      ],
      priest: [
        { kind: 'buff', text: 'Soul Warding cuts the mana cost of Power Word: Shield by 60% (was 15%). Penance base healing doubled.' },
        { kind: 'buff', text: 'Power Infusion always applies to the Priest as well as the target, and Power Word: Shield benefits from it.' },
      ],
      shaman: [
        { kind: 'buff', text: "Riptide: 8 second cooldown (was 12), 20% of spell power per tick (was 10%), an initial tick on application, and a 50% bonus to Chain Heal (was 25%)." },
        { kind: 'buff', text: 'Purification shortens Healing Wave and Chain Heal casts by up to 0.5 seconds. Tidal Focus reduces mana costs by up to 10% (was 5%). Mana Tide Totem grants 25% more mana.' },
      ],
      warrior: [
        { kind: 'buff', spec: 'Arms', text: 'Spearing Strike generates 15 Rage instead of costing 15, has a 15 second cooldown (was 20), and its bonus damage also applies to targets with a physical damage absorb such as Ice Barrier, Mana Shield, Power Word: Shield, or Templar\'s Bulwark.' },
        { kind: 'buff', spec: 'Arms', text: 'Mortal Strike deals 150% weapon damage (was 100%).' },
        { kind: 'buff', spec: 'Fury', text: 'Enrage lasts 12 seconds: a 30% chance when hit to deal 2-10% more physical damage, or a 100% chance when critically hit to deal 5-25% more. The weaker one only replaces the crit version in its last 3 seconds.' },
        { kind: 'change', spec: 'Protection', text: 'Iron Will is now 3 points for 5/10/15% shorter Fear and Stun (was 5 points for 3-15%).' },
      ],
    },
  },
  {
    id: 'hotfix-dec-14',
    title: 'Hotfixes, December 14',
    date: '2026-12-14',
    url: HOTFIXES_DEC_14,
    all: [
      { kind: 'buff', text: "Most gear from Barrow Deeps, Hyjal Summit, and Onyxia's Lair was modestly improved." },
      { kind: 'fix', text: 'Barrow Deeps, Well of Sorrow: having Power Overwhelming and Clearcasting at the same time no longer blocks spellcasting.' },
      { kind: 'fix', text: 'Power Overwhelming can no longer be taken outside raid instances.' },
      { kind: 'nerf', text: 'Hyjal Summit: the Underdusk Frenzies hit significantly less hard in melee.' },
      { kind: 'change', text: 'More guards at the Summit of Eternity flight point on Mount Hyjal, to cut down on brawling.' },
      { kind: 'fix', text: 'Lady Katrana Prestor and Highlord Bolvar Fordragon stay available longer for "The True Masters" while "The Great Masquerade" is active.' },
    ],
    classes: {
      mage: [{ kind: 'change', spec: 'Frost', text: "Winter's Chill's chance to apply from Frostbolt scales with that Frostbolt's cast time against the longest Frostbolt cast, so five stacks take about as long at any rank." }],
    },
  },
  {
    id: 'hotfix-dec-11',
    title: 'Hotfixes, December 11',
    date: '2026-12-11',
    url: HOTFIXES_DEC_11,
    all: [
      { kind: 'nerf', text: "Hyjal Summit, Anara Chillwind: Singularity and Starfall deal less damage and can be resisted, and the first Starfall comes later. Lunar Mark has a longer cooldown and hits 5 targets (was 6). Lunar Venting deals less damage; Lunar Fire's cooldown is shorter." },
      { kind: 'change', text: 'Two enemies outside the Barrow Deeps portal in Winterspring were removed.' },
      { kind: 'buff', text: 'Alchemy: most 30-minute stat elixirs last an hour, Winterfall Firewater and Distilled Firewater last 30 minutes (was 20), and many flasks, elixirs, and potions need fewer materials.' },
      { kind: 'nerf', text: 'Enchanting: disenchanting crafted raid items no longer yields Malleable Essence of Nature.' },
      { kind: 'buff', text: 'Damaged Undermine Supply Crate: larger yields weighted toward raiding herbs, a better chance at a rare bonus, and Dark Rune and Death Lotus added.' },
    ],
    classes: {
      mage: [{ kind: 'buff', text: 'Lower ranks of Ice Barrier, Mana Shield, Fire Ward, and Frost Ward absorb more.' }],
      priest: [{ kind: 'buff', text: 'Power Word: Shield ranks 1 to 9 absorb more, most at the lowest ranks.' }],
      warlock: [{ kind: 'buff', text: 'Drain Life ranks 1 to 5 drain more.' }],
    },
  },
  {
    id: 'hotfix-dec-10',
    title: 'Hotfixes, December 10',
    date: '2026-12-10',
    url: HOTFIXES_DEC_10,
    all: [
      { kind: 'nerf', text: 'Barrow Deeps and Hyjal Summit: all enemy melee damage reduced by 25%, with lower health and damage on most of the early and middle bosses. Onyxia is unchanged.' },
      { kind: 'fix', text: 'The Draconic Infused Emblem is now unique-equipped.' },
      { kind: 'buff', text: 'Warsong Gulch: capturing the flag awards 180 honor (was 80).' },
      { kind: 'change', text: 'Blackrock Spire: Rend Blackhand, Pyroguard Emberseer, and Lord Valthalak are now elite, and the Chromatic Elite Guards respawn with General Drakkisath.' },
    ],
    classes: {
      hunter: [
        { kind: 'fix', text: 'Explosive Trap hits its targets consistently and triggers Entrapment.' },
        { kind: 'fix', text: 'Several Hunters can each have an Explosive Trap or Frost Trap on the same target.' },
      ],
    },
  },
  {
    id: 'hotfix-dec-9',
    title: 'Hotfixes, December 9',
    date: '2026-12-09',
    url: HOTFIXES_DEC_9,
    all: [
      { kind: 'change', text: "Warchief's Blessing, Might of Stormwind, and Rallying Cry of the Dragonslayer now apply in all six capital cities. Warchief's Blessing and Might of Stormwind no longer apply in Durotar, The Barrens, Elwynn Forest, Westfall, or Redridge Mountains." },
      { kind: 'fix', text: 'Darkmoon Faire Decks now work.' },
      { kind: 'fix', text: 'Enchant Bracer - Lesser Deflection and Enchant Necklace - Deflection grant 5 Defense (was 2).' },
      { kind: 'fix', text: 'Stratholme: Premium Grimm Tobacco consistently spawns Ezra Grimm, and Grand Crusader Dathrohan always transforms at 40% health.' },
    ],
    classes: {
      paladin: [
        { kind: 'fix', text: "The Bloody Missive can be bought from Bartender Lillian in Theramore if it was lost or never looted after Elrick, Paladin of the Silver Hand." },
      ],
    },
  },
  {
    id: 'hotfix-dec-8',
    title: 'Hotfixes, December 8',
    date: '2026-12-08',
    url: HOTFIXES_DEC_8,
    all: [
      { kind: 'buff', text: "Healthstones, Major and Minor Recombobulators, Night Dragon's Breath, Whipper Root Tuber, and several other healing consumables heal for 25% more." },
      { kind: 'buff', text: "Absorbs on Mark of the Red Flight, Blazing Emblem, Gnomish Harm Prevention Belt, Talisman of Arathor, Defiler's Talisman, and Jang'thraze increased by 25%. Lesser Arcanum of Constitution grants 50% more health." },
      { kind: 'nerf', text: "Iceblade Hacker, Warblade of Caer Darrow, Dreadfrost Saber, and the Defias Enforcer's Garb set bonus no longer trigger from non-damaging attacks, or twice from Execute." },
      { kind: 'change', text: 'Undead: Touch of the Grave damage lowered to 4% of maximum health (was 5%), and its healing increased by 25%.' },
    ],
    classes: {
      hunter: [
        { kind: 'nerf', text: "Pets were gaining too much hit chance. They now gain hit chance from the Hunter's ranged hit chance." },
        { kind: 'fix', text: "Summon Hawk's damage reduction was larger than intended." },
        { kind: 'buff', text: 'Pet base health and health scaling increased by 25%.' },
        { kind: 'nerf', text: 'Pet auto attack damage reduced by 20%.' },
        { kind: 'buff', text: 'Mend Pet healing increased by 25%.' },
      ],
      warlock: [
        { kind: 'buff', text: 'Pet base health and health scaling increased by 25%.' },
        { kind: 'nerf', text: 'Pet auto attack damage reduced by 20%.' },
        { kind: 'buff', text: 'Health Funnel healing increased by 25%.' },
        { kind: 'fix', text: 'Characters missing Apprentice Riding after their level 40 mount quest get it by summoning the class mount.' },
      ],
      paladin: [
        { kind: 'fix', text: 'Characters missing Apprentice Riding after their level 40 mount quest get it by summoning the class mount.' },
        { kind: 'fix', text: "Revelation is no longer consumed by the first Holy Shock or Light's Vigil, so those can critically strike." },
      ],
    },
  },
  {
    id: 'hotfix-dec-7',
    title: 'Hotfixes, December 7',
    date: '2026-12-07',
    url: HOTFIXES_DEC_7,
    all: [
      { kind: 'nerf', text: 'Bind-on-Pickup rewards from dungeon encounters, the Dire Maul Tribute chest included, can only go to players present for the kill.' },
      { kind: 'fix', text: 'Potion of Demon Slaying and Potion of Beast Slaying now grant Ranged Attack Power against their targets.' },
    ],
    classes: {
      hunter: [{ kind: 'fix', text: 'Some talents from early development were reachable by mistake. They are removed and the points refunded.' }],
      priest: [{ kind: 'fix', text: 'Some talents from early development were reachable by mistake. They are removed and the points refunded.' }],
      druid: [{ kind: 'fix', text: "Whitemane's Chapeau now reduces the cast time of Revive." }],
    },
  },
  {
    id: 'tuning-dec-4-7',
    title: 'Class tuning, December 4 and 7',
    date: '2026-12-04',
    url: 'https://us.forums.blizzard.com/en/wow/t/class-tuning-incoming-%E2%80%93-december-4-7/2438971',
    classes: {
      druid: [
        { kind: 'buff', text: 'Natural Reaction dodge bonus increased to 2/4/6/8/10% (was 1/2/3/4/5%).' },
        { kind: 'buff', text: 'Thick Hide armor per level increased to 1/2/3 (was 0.66/1.33/2).' },
        { kind: 'buff', text: 'Lacerate weapon damage per stack increased to 20% (was 10%).' },
        { kind: 'nerf', text: 'Maul threat multiplier lowered to 1.2 (was 1.75).' },
        { kind: 'nerf', text: 'Lacerate weapon damage threat multiplier lowered to 1.5 (was 3.33).' },
        { kind: 'nerf', text: 'Lacerate damage-over-time threat multiplier lowered to 2.3 (was 3.33).' },
        { kind: 'nerf', text: 'Primal Bite threat multiplier lowered to 2.1 (was 3).' },
      ],
      hunter: [
        { kind: 'nerf', text: 'Strider Kick now shares a cooldown with Aimed Shot and Multi-Shot.' },
        { kind: 'nerf', text: 'Arcane Shot damage reduced by about 30% on all ranks.' },
        { kind: 'nerf', text: "Hunter's Mark grants 90 ranged attack power at max rank (was 143)." },
        { kind: 'nerf', text: 'Trueshot Aura grants 90 ranged attack power at max rank (was 100).' },
        { kind: 'nerf', text: 'Lone Wolf increases damage done with no pet by 15% (was 20%).' },
        { kind: 'nerf', text: 'Volley now has a 30 second cooldown.' },
        { kind: 'nerf', text: 'Summon Hawk damage reduced by about 25%, undoing an unintended increase from an earlier fix.' },
      ],
      paladin: [
        { kind: 'buff', text: 'Righteous Fury threat bonus increased to 80% (was 33%).' },
        { kind: 'nerf', text: 'Seal of Fury, Judgement of Fury, and Holy Shield damage reduced by about 18%.' },
        { kind: 'buff', text: 'Seal of Fury converts 100% of its damage into an absorb (was 50%).' },
        { kind: 'buff', text: 'Improved Righteous Fury reduces damage taken by 4/8/12% (was 3/6/9%).' },
        { kind: 'buff', spec: 'Holy', text: 'Holy Shock base healing increased by 20%.' },
        { kind: 'buff', spec: 'Holy', text: "Oath of Light's benefits increased by about 50%." },
      ],
      priest: [
        { kind: 'buff', spec: 'Shadow', text: 'Shadow Weaving increases Shadow damage by 3% per stack (was 2%).' },
        { kind: 'buff', spec: 'Shadow', text: 'Improved Mind Flay increases damage per subsequent tick by 18/25% (was 10/20%).' },
      ],
      rogue: [
        { kind: 'buff', text: 'Eviscerate damage increased by 11%.' },
        { kind: 'buff', text: 'Deadly Poison damage increased by 35%.' },
        { kind: 'buff', text: 'Instant Poison damage increased by 20%.' },
        { kind: 'buff', text: 'Garrote and Rupture damage increased by 18%.' },
        { kind: 'buff', spec: 'Assassination', text: 'Mutilate deals 100% weapon damage (was 90%) and 50% more to poisoned targets (was 20%).' },
        { kind: 'buff', spec: 'Combat', text: 'Aggression increases Eviscerate and Sinister Strike damage by 10/20/30% (was 5/10/15%).' },
        { kind: 'buff', spec: 'Subtlety', text: 'Hemorrhage deals 145% weapon damage (was 100%), 210% with a dagger (was 145%), and raises Rupture and Garrote damage by 40% (was 15%).' },
        { kind: 'buff', spec: 'Subtlety', text: 'Boot Knife also reduces the cost of the next finishing move by 10 Energy when it triggers.' },
        { kind: 'buff', spec: 'Subtlety', text: "Death Mark's cap on stored damage increased by 50%." },
      ],
      shaman: [
        { kind: 'buff', spec: 'Elemental', text: 'Call of Thunder also reduces the mana cost of Lightning Bolt and Chain Lightning by 50%.' },
        { kind: 'buff', spec: 'Elemental', text: 'Lightning Mastery cooldown reduced to 2 minutes (was 3).' },
        { kind: 'buff', spec: 'Enhancement', text: 'Maelstrom Weapon also grants 1/3/5/7/9% spell hit and 3/6/9/12/15% Lightning Bolt damage per stack.' },
      ],
    },
  },
  {
    id: 'hotfix-dec-3',
    title: 'Hotfixes, December 3',
    date: '2026-12-03',
    url: HOTFIXES,
    all: [{ kind: 'fix', text: 'Dire Maul Tribute buffs no longer persist through death.' }],
    classes: {
      paladin: [
        { kind: 'fix', spec: 'Retribution', text: 'Eye for an Eye now damages the attacker instead of the current target.' },
        { kind: 'nerf', spec: 'Retribution', text: 'Eye for an Eye no longer deals damage when a heal over time critically heals the Paladin.' },
        { kind: 'nerf', spec: 'Retribution', text: 'Sanctified Judgements no longer restores more mana than intended with Benediction.' },
      ],
      rogue: [
        { kind: 'nerf', spec: 'Assassination', text: 'Relentless Strikes is no longer treated as always 5/5.' },
        { kind: 'buff', spec: 'Subtlety', text: "Preparation now resets Shank's cooldown." },
      ],
      warlock: [
        { kind: 'fix', spec: 'Demonology', text: 'Demonic Aegis no longer makes Demon Skin and Demon Armor fall off when entering or leaving instances.' },
      ],
    },
  },
  {
    id: 'hotfix-dec-1',
    title: 'Hotfixes, December 1',
    date: '2026-12-01',
    url: HOTFIXES,
    all: [
      { kind: 'buff', text: 'Stamina gives 15 health per point above 20 (was 10).' },
      { kind: 'buff', text: 'Bandages, food, and healing potions restore 25% more health. Drinks restore 25% more mana.' },
      { kind: 'change', text: 'Outdoor enemies deal 20% more damage, and enemies in level 50+ dungeons 10% more, to match.' },
    ],
    classes: {
      druid: [
        { kind: 'fix', text: 'Demoralizing Roar now taps its targets.' },
        { kind: 'fix', spec: 'Feral Combat', text: 'Feral Charge (Cat) no longer breaks Prowl on No Path Available or No Line of Sight.' },
      ],
      mage: [
        { kind: 'nerf', spec: 'Arcane', text: 'Frostfire Bolt no longer gets double the benefit from Arcane Blast stacks.' },
        { kind: 'nerf', spec: 'Arcane', text: 'Blizzard no longer rolls for Clearcasting at lower ranks or twice at max rank.' },
        { kind: 'nerf', spec: 'Fire', text: 'Back-to-back Pyroblasts no longer keep the benefit of Heating Up.' },
        { kind: 'nerf', spec: 'Frost', text: 'Fingers of Frost rolls once per wave of Blizzard instead of once per target hit.' },
        { kind: 'nerf', text: 'PvP: Frigid Power is now Magic and can be dispelled.' },
      ],
      priest: [
        { kind: 'fix', text: 'Soulstone now works after Spirit of Redemption ends.' },
        { kind: 'buff', text: 'Shadow Focus now increases the chance Mana Burn lands.' },
      ],
      rogue: [
        { kind: 'fix', text: 'Hack and Slash reapplies correctly after resurrecting in a battleground.' },
        { kind: 'change', text: 'Sap no longer has a chance to raise weapon skill.' },
      ],
      shaman: [{ kind: 'buff', text: 'Windfury Totem now grants its attack power increase.' }],
      warlock: [
        { kind: 'fix', text: 'Succubus and Incubus now have the correct spell critical strike chance.' },
        { kind: 'fix', spec: 'Demonology', text: 'Demonic Sacrifice no longer drops on login with a Demonic Pact pet out.' },
        { kind: 'fix', spec: 'Destruction', text: 'Bane of Havoc keeps working when its target changes or despawns.' },
      ],
    },
  },
  {
    id: 'hotfix-nov-25',
    title: 'Hotfixes, November 25',
    date: '2026-11-25',
    url: HOTFIXES,
    classes: {
      druid: [
        { kind: 'buff', text: 'Hurricane now lands its final hit.' },
        { kind: 'buff', spec: 'Balance', text: 'Improved Wrath renamed Starlight Wrath, and also cuts Starfire cast time by 0.1 to 0.5 seconds.' },
        { kind: 'buff', spec: 'Balance', text: 'Improved Moonfire renamed Moon and Stars, and gives Starfire a 50/100% chance to ignore pushback.' },
        { kind: 'change', spec: 'Balance', text: 'Improved Starfire is now 2 points for 8/15%. Druids with 3 or more points in it had their talents reset.' },
        { kind: 'buff', spec: 'Balance', text: 'Eclipse also increases Wrath critical strike chance by 7/13/20% at all times.' },
        { kind: 'change', spec: 'Balance', text: 'Moonfury replaced by Dreamstate: 20 to 100% of Innervate’s benefit for the Druid when cast on someone else.' },
        { kind: 'buff', spec: 'Balance', text: 'Moonkin Form also increases Arcane and Nature damage by 10%.' },
        { kind: 'buff', spec: 'Balance', text: 'Genesis now increases Hurricane damage and Tranquility healing.' },
      ],
      hunter: [
        { kind: 'buff', text: 'Pets now have critical strike chance on melee attacks (was 0%).' },
        { kind: 'buff', spec: 'Beast Mastery', text: 'Summoned Hawks get about 5% more critical strike chance, as intended.' },
        { kind: 'change', spec: 'Beast Mastery', text: 'Summoned Hawks attack even with the pet on Passive, and Dismiss Pet or right-clicking their icon sends them off.' },
      ],
      paladin: [
        { kind: 'buff', text: 'Judgements on enemies now refresh from attacks below 20 seconds.' },
        { kind: 'buff', text: 'Exorcism can now critically strike.' },
        { kind: 'buff', spec: 'Holy', text: 'Oath of Light lasts 60 minutes.' },
      ],
      rogue: [
        { kind: 'change', text: 'Poisons and Blinding Powder are temporarily bind-on-pickup while Blizzard fixes a bug.' },
        { kind: 'nerf', text: 'Poised is now removed by Sap or Distract in stealth.' },
      ],
      shaman: [
        { kind: 'fix', text: 'Chain Lightning consumes Clearcasting when 5 stacks of Maelstrom Weapon are also up.' },
      ],
      warlock: [
        { kind: 'buff', text: 'Pets now have critical strike chance on melee attacks (was 0%).' },
        { kind: 'nerf', text: 'Succubus and Incubus lose 5% critical strike chance they were not meant to have.' },
      ],
      warrior: [
        { kind: 'fix', spec: 'Arms', text: 'Weaponmaster reapplies after dying in a battleground.' },
      ],
    },
  },
];

/** The talent tree with the most points in the active group, if the sync has talents. */
export function activeSpec(talents: { active: boolean; trees: Record<string, number> }[] | null | undefined) {
  const group = talents?.find(t => t.active) ?? talents?.[0];
  if (!group) return null;
  const [tree] = Object.entries(group.trees).sort((a, b) => b[1] - a[1])[0] ?? [];
  return tree ?? null;
}

export interface GoatNotes {
  batch: PatchBatch;
  mine: PatchNote[]; // class-wide, everyone, and the goat's own spec
  other: PatchNote[]; // filed under another spec of the class
}

/** Every batch with something for this class, split into lines for this goat and lines for other specs. */
export function notesFor(cls: string | null, spec: string | null): GoatNotes[] {
  return patchBatches
    .map(batch => {
      const classNotes = (cls && batch.classes[cls]) || [];
      // Without talents every line of the class counts; with them, the goat's spec comes first
      const mine = spec
        ? [...classNotes.filter(n => n.spec === spec), ...classNotes.filter(n => !n.spec)]
        : classNotes;
      const other = spec ? classNotes.filter(n => n.spec && n.spec !== spec) : [];
      return { batch, mine: [...mine, ...(batch.all ?? [])], other };
    })
    .filter(g => g.mine.length + g.other.length > 0);
}
