// WoW: Forever raid attunements, broken into one-click steps for the tracker on /attunements.
// Quest names, NPCs, and order come from Blizzard's Dec 3 article "World of Warcraft: Forever Raids Go Live
// December 9". Notes marked `classic` fill gaps the article leaves with how the original game did it; Forever
// may differ. Step ids are saved in visitors' browsers: never rename or reuse one, only add new ones.

export const ATTUNEMENT_SOURCE = 'https://worldofwarcraft.blizzard.com/en-us/news/24320506';

export type Faction = 'alliance' | 'horde';

export interface Step {
  id: string;
  title: string; // quest name or the action
  detail: string; // where and what, one or two short sentences
  where?: string;
  tags?: ('dungeon' | 'elite' | 'group' | 'travel')[];
  classic?: string; // extra detail from the original game, not from Blizzard's Forever article
}

export interface StepGroup {
  label: string;
  steps: Step[];
}

export interface RaidGuide {
  key: 'barrow-deeps' | 'hyjal-summit' | 'onyxias-lair';
  name: string;
  size: number;
  bosses: number;
  where: string;
  summary: string;
  // Shared steps, or per-faction steps when the chain differs
  groups: StepGroup[] | Record<Faction, StepGroup[]>;
}

const ready = (key: string, where: string): StepGroup => ({
  label: 'Getting in',
  steps: [
    { id: `${key}-60`, title: 'Reach level 60', detail: 'It is a level 60 raid.' },
    { id: `${key}-entrance`, title: 'Find the entrance', detail: where, tags: ['travel'] },
    { id: `${key}-group`, title: 'Get a group together', detail: 'Sign up with the raid team in Discord.', tags: ['group'] },
  ],
});

const onyxiaPrep: StepGroup = {
  label: 'Before the pull',
  steps: [
    {
      id: 'ony-fire-res',
      title: 'Collect some fire resistance',
      detail: 'Blizzard recommends it. She breathes fire across three phases.',
    },
    {
      id: 'ony-amulet-bags',
      title: 'Keep the amulet in your bags',
      detail: 'Every raid member needs the Drakefire Amulet in their inventory to enter. It does not need to be equipped.',
    },
  ],
};

export const raidGuides: RaidGuide[] = [
  {
    key: 'barrow-deeps',
    name: 'Barrow Deeps',
    size: 10,
    bosses: 8,
    where: 'Inside Mount Hyjal. Entrances from Mount Hyjal, Winterspring, and Blackmaw Hold.',
    summary: 'No attunement announced. Hit 60 and walk in.',
    groups: [ready('barrow', 'Inside Mount Hyjal, with entrances from Mount Hyjal, Winterspring, and Blackmaw Hold. Any of them works.')],
  },
  {
    key: 'hyjal-summit',
    name: 'Hyjal Summit',
    size: 20,
    bosses: 13,
    where: 'The summit of Mount Hyjal, near the World Tree Nordrassil.',
    summary: 'No attunement announced. Starts with an ancient guardian, then splits into routes above and below ground.',
    groups: [ready('hyjal', 'The summit of Mount Hyjal, near the World Tree Nordrassil.')],
  },
  {
    key: 'onyxias-lair',
    name: "Onyxia's Lair",
    size: 40,
    bosses: 1,
    where: 'Dustwallow Marsh.',
    summary: 'Needs the Drakefire Amulet. Each faction has its own chain, with elite quests and several dungeon trips. Start early.',
    groups: {
      alliance: [
        {
          label: 'Burning Steppes and Stormwind',
          steps: [
            {
              id: 'ony-a-menace',
              title: 'Dragonkin Menace',
              detail: 'From Helendis Riverhorn in the Burning Steppes.',
              where: 'Burning Steppes',
              classic: 'Helendis is at Morgan\'s Vigil. The quest is to thin out the black dragonkin nearby.',
            },
            ...[1, 2, 3, 4, 5, 6].map(n => ({
              id: `ony-a-masters-${n}`,
              title: `The True Masters (${n} of 6)`,
              detail: n === 1
                ? 'Six quests by the same name, looking into the Black Dragonflight and the Blackrock clan.'
                : 'Same name, next part. Follow where the last one sent you.',
              tags: ['travel' as const],
              ...(n === 1 ? { classic: 'Mostly talking. The chain moves between the Burning Steppes, Lakeshire, and Stormwind.' } : {}),
            })),
          ],
        },
        {
          label: 'Blackrock Depths',
          steps: [
            {
              id: 'ony-a-windsor',
              title: 'Marshal Windsor',
              detail: 'From Marshal Maxwell at Morgan\'s Vigil. Find Windsor, or proof of his death, in Blackrock Depths.',
              where: 'Blackrock Depths',
              tags: ['dungeon'],
            },
            {
              id: 'ony-a-hope',
              title: 'Abandoned Hope',
              detail: 'Windsor sends you back to Maxwell. Turn it in. The chain pauses here.',
              where: 'Burning Steppes',
            },
            {
              id: 'ony-a-note',
              title: 'A Crumpled Up Note',
              detail: 'Drops from Anvilrage dwarves in Blackrock Depths. It starts a quest. Bring it to Windsor in his cell.',
              where: 'Blackrock Depths',
              tags: ['dungeon'],
              classic: 'The drop rate was low. Everyone in the group who needs it should loot their own.',
            },
            {
              id: 'ony-a-shred',
              title: 'A Shred of Hope',
              detail: 'Get Windsor\'s lost information from Golem Lord Argelmach and General Angerforge.',
              where: 'Blackrock Depths',
              tags: ['dungeon'],
            },
            {
              id: 'ony-a-jailbreak',
              title: 'Jail Break!',
              detail: 'Help Windsor escape Blackrock Depths, then report to Maxwell at Morgan\'s Vigil.',
              where: 'Blackrock Depths',
              tags: ['dungeon', 'group'],
              classic: 'An escort. If Windsor dies, the whole group starts it again.',
            },
          ],
        },
        {
          label: 'Stormwind',
          steps: [
            {
              id: 'ony-a-rendezvous',
              title: 'Stormwind Rendezvous',
              detail: 'Talk to Squire Rowe at the Stormwind gates to call Windsor.',
              where: 'Stormwind',
            },
            {
              id: 'ony-a-masquerade',
              title: 'The Great Masquerade',
              detail: 'Bring friends. If Windsor is not there, talk to Squire Rowe at the gates.',
              where: 'Stormwind',
              tags: ['group', 'elite'],
            },
            {
              id: 'ony-a-eye',
              title: "The Dragon's Eye",
              detail: 'Highlord Bolvar Fordragon sends you to find someone who can help.',
              tags: ['travel'],
              classic: 'That someone was Haleh, at the top of Mazthoril in Winterspring.',
            },
          ],
        },
        {
          label: 'Upper Blackrock Spire',
          steps: [
            {
              id: 'ony-a-blood',
              title: 'Blood of the Black Dragon Champion',
              detail: 'Loot it from General Drakkisath, the last boss of Upper Blackrock Spire.',
              where: 'Upper Blackrock Spire',
              tags: ['dungeon', 'group'],
              classic: 'Upper Blackrock Spire needed a key, the Seal of Ascension. One per group was enough.',
            },
            {
              id: 'ony-a-amulet',
              title: 'Drakefire Amulet',
              detail: 'Turn in the blood. You get the Drakefire Amulet.',
              classic: 'The turn-in was Haleh in Winterspring.',
            },
          ],
        },
        onyxiaPrep,
      ],
      horde: [
        {
          label: 'Badlands and Lower Blackrock Spire',
          steps: [
            {
              id: 'ony-h-thunder',
              title: 'Blood and Thunder',
              detail: 'From Warlord Goretooth in Kargath.',
              where: 'Badlands',
            },
            {
              id: 'ony-h-command',
              title: "Warlord's Command",
              detail: 'Goretooth sends you through Lower Blackrock Spire.',
              where: 'Lower Blackrock Spire',
              tags: ['dungeon', 'group'],
              classic: 'Kill Highlord Omokk, War Master Voone, and Overlord Wyrmthalak, and pick up the Important Blackrock Documents.',
            },
          ],
        },
        {
          label: 'Orgrimmar',
          steps: [
            {
              id: 'ony-h-eitrigg',
              title: 'Talk to Eitrigg',
              detail: 'Goretooth sends you to Eitrigg in Orgrimmar.',
              where: 'Orgrimmar',
              tags: ['travel'],
            },
            {
              id: 'ony-h-thrall',
              title: 'Take it to Thrall',
              detail: 'Eitrigg sends you to Thrall for council.',
              where: 'Orgrimmar',
            },
            {
              id: 'ony-h-rend',
              title: 'For the Horde!',
              detail: 'Bring Thrall the head of Warchief Rend Blackhand from Blackrock Spire.',
              where: 'Blackrock Spire',
              tags: ['dungeon', 'group'],
              classic: 'Blizzard\'s article says Lower Blackrock Spire. In the original game Rend was in Upper, which needed the Seal of Ascension.',
            },
            {
              id: 'ony-h-wind',
              title: 'What the Wind Carries',
              detail: 'Thrall shares what he found.',
              where: 'Orgrimmar',
            },
          ],
        },
        {
          label: 'Rexxar and Myranda',
          steps: [
            {
              id: 'ony-h-champion',
              title: 'The Champion of the Horde',
              detail: 'Find Rexxar. He wanders Desolace.',
              where: 'Desolace',
              tags: ['travel'],
              classic: 'He walks the main road. Give it a few minutes.',
            },
            {
              id: 'ony-h-testament',
              title: 'The Testament of Rexxar',
              detail: 'Take Rexxar\'s testament to Myranda the Hag.',
              where: 'Western Plaguelands',
              tags: ['travel'],
            },
            {
              id: 'ony-h-oculus',
              title: 'Oculus Illusions',
              detail: 'Collect Black Dragonspawn Eyes for Myranda.',
              classic: 'The eyes dropped from black dragonspawn in the Burning Steppes and Blackrock Spire.',
            },
          ],
        },
        {
          label: 'Emberstrife',
          steps: [
            {
              id: 'ony-h-emberstrife',
              title: 'Emberstrife',
              detail: 'Use the Amulet of Draconic Subversion and find the drake Emberstrife.',
              where: 'Dustwallow Marsh',
              tags: ['travel'],
            },
            {
              id: 'ony-h-skull-scryer',
              title: 'The Test of Skulls, Scryer',
              detail: 'Bring Emberstrife the skull of Scryer.',
              tags: ['elite', 'group'],
              classic: 'Scryer was in Winterspring, at Mazthoril.',
            },
            {
              id: 'ony-h-skull-somnus',
              title: 'The Test of Skulls, Somnus',
              detail: 'Bring Emberstrife the skull of Somnus.',
              tags: ['elite', 'group'],
              classic: 'Somnus flew around the Swamp of Sorrows.',
            },
            {
              id: 'ony-h-skull-chronalis',
              title: 'The Test of Skulls, Chronalis',
              detail: 'Bring Emberstrife the skull of Chronalis.',
              tags: ['elite', 'group'],
              classic: 'Chronalis stood at the Caverns of Time entrance in Tanaris.',
            },
            {
              id: 'ony-h-skull-axtroz',
              title: 'The Test of Skulls, Axtroz',
              detail: 'Bring Emberstrife the skull of Axtroz.',
              tags: ['elite', 'group'],
              classic: 'Axtroz was near Grim Batol in the Wetlands.',
            },
            {
              id: 'ony-h-ascension',
              title: 'Ascension...',
              detail: 'Emberstrife gives you the Dull Drakefire Amulet. Take it back to Rexxar.',
              where: 'Desolace',
              tags: ['travel'],
            },
          ],
        },
        {
          label: 'Upper Blackrock Spire',
          steps: [
            {
              id: 'ony-h-blood',
              title: 'Blood of the Black Dragon Champion',
              detail: 'Loot it from General Drakkisath, the last boss of Upper Blackrock Spire.',
              where: 'Upper Blackrock Spire',
              tags: ['dungeon', 'group'],
              classic: 'Upper Blackrock Spire needed a key, the Seal of Ascension. One per group was enough.',
            },
            {
              id: 'ony-h-amulet',
              title: 'Drakefire Amulet',
              detail: 'Return to Rexxar in Desolace. He gives you the Drakefire Amulet.',
              where: 'Desolace',
            },
          ],
        },
        onyxiaPrep,
      ],
    },
  },
];
