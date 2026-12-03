// A hand-drawn, approximate pixel map of Kalimdor and the Eastern Kingdoms for the Field notes panel.
// Coastlines are polygons on a W x H grid; FieldNotes.astro rasterizes them at build time and colors
// each land pixel by its nearest zone (`at`), so zone borders fall out of the point placement.
// Positions are eyeballed from the classic world map, not surveyed. `weight` shrinks or grows a
// zone's share of the land (small zones like Moonglade get < 1).

export const MAP_W = 100;
export const MAP_H = 72;

type Pt = [number, number];

export const COASTS: { continent: 'Kalimdor' | 'Eastern Kingdoms'; poly: Pt[] }[] = [
  {
    continent: 'Kalimdor',
    poly: [
      [13, 9], [17, 5], [22, 3], [28, 3], [33, 4], [36, 7], [35, 11], [34, 14], [37, 15], [41, 16],
      [43, 18], [41, 20], [37, 20], [36, 22], [37, 26], [36, 30], [37, 34], [39, 37], [38, 41],
      [34, 43], [35, 47], [36, 51], [34, 56], [30, 60], [25, 62], [20, 61], [15, 58], [11, 54],
      [9, 49], [8, 44], [9, 39], [6, 34], [6, 29], [8, 24], [10, 20], [12, 16], [11, 12],
    ],
  },
  // Teldrassil, off the northwest coast
  { continent: 'Kalimdor', poly: [[4, 4], [8, 2], [11, 4], [10, 8], [6, 9], [3, 7]] },
  {
    continent: 'Eastern Kingdoms',
    poly: [
      [60, 12], [63, 9], [68, 7], [75, 6], [82, 5], [88, 6], [92, 9], [91, 13], [88, 16], [89, 20],
      [85, 22], [83, 25], [84, 29], [85, 34], [86, 38], [86, 42], [88, 45], [90, 49], [89, 54],
      [85, 57], [80, 57], [79, 61], [78, 66], [76, 70], [73, 69], [72, 64], [71, 58], [69, 55],
      [65, 54], [63, 50], [64, 45], [67, 41], [68, 37], [67, 33], [70, 30], [71, 27], [69, 25],
      [65, 25], [62, 22], [59, 18], [59, 14],
    ],
  },
];

export interface MapZone {
  at: Pt;
  color: string; // muted terrain color
  weight?: number;
}

// Keys match the "Explore <Zone>" achievement names in the roster feed.
export const ZONES: Record<string, MapZone> = {
  // Kalimdor
  'Teldrassil': { at: [7, 5], color: '#3f6b4a' },
  'Darkshore': { at: [14, 12], color: '#3d5a52', weight: 0.8 },
  'Moonglade': { at: [24, 6], color: '#4f7a5e', weight: 0.55 },
  'Winterspring': { at: [31, 8], color: '#8c9db5' },
  'Felwood': { at: [21, 11], color: '#4d5a32' },
  'Ashenvale': { at: [21, 17], color: '#35604a' },
  'Azshara': { at: [38, 17], color: '#7a5a78', weight: 0.9 },
  'Stonetalon Mountains': { at: [14, 22], color: '#6b6352' },
  'Desolace': { at: [11, 32], color: '#7a7262' },
  'The Barrens': { at: [26, 30], color: '#9a8650', weight: 1.3 },
  'Durotar': { at: [33, 24], color: '#a0603e', weight: 0.8 },
  'Mulgore': { at: [19, 36], color: '#7d8c48' },
  'Dustwallow Marsh': { at: [34, 39], color: '#4a6052' },
  'Feralas': { at: [13, 45], color: '#3e6a3a' },
  'Thousand Needles': { at: [24, 46], color: '#a07a52' },
  'Tanaris': { at: [30, 53], color: '#c2a46a' },
  "Un'Goro Crater": { at: [22, 54], color: '#4f7a3a', weight: 0.85 },
  'Silithus': { at: [15, 53], color: '#a8905a' },
  // Eastern Kingdoms
  'Tirisfal Glades': { at: [65, 11], color: '#5a6a4a' },
  'Western Plaguelands': { at: [74, 12], color: '#6a6a44' },
  'Eastern Plaguelands': { at: [84, 10], color: '#6e5e4a' },
  'Silverpine Forest': { at: [63, 17], color: '#3f5a50' },
  'Alterac Mountains': { at: [70, 17], color: '#8a96aa', weight: 0.8 },
  'Hillsbrad Foothills': { at: [69, 21], color: '#5e7a44', weight: 0.8 },
  'The Hinterlands': { at: [84, 16], color: '#4a7a46' },
  'Arathi Highlands': { at: [78, 22], color: '#7c8250' },
  'Wetlands': { at: [75, 28], color: '#4c6a5a' },
  'Dun Morogh': { at: [72, 34], color: '#9aa8bc' },
  'Loch Modan': { at: [80, 32], color: '#6a8a4a', weight: 0.8 },
  'Searing Gorge': { at: [76, 39], color: '#8a4a32', weight: 0.75 },
  'Badlands': { at: [83, 37], color: '#a8784a', weight: 0.85 },
  'Burning Steppes': { at: [79, 43], color: '#6e3a30', weight: 0.85 },
  'Elwynn Forest': { at: [71, 45], color: '#4e8048' },
  'Redridge Mountains': { at: [83, 45], color: '#8a6648', weight: 0.75 },
  'Westfall': { at: [67, 51], color: '#a8984e', weight: 0.85 },
  'Duskwood': { at: [73, 51], color: '#33473e', weight: 0.85 },
  'Deadwind Pass': { at: [79, 51], color: '#5a5650', weight: 0.6 },
  'Swamp of Sorrows': { at: [86, 49], color: '#3e5a4a', weight: 0.7 },
  'Blasted Lands': { at: [85, 54], color: '#8a4436', weight: 0.75 },
  'Stranglethorn Vale': { at: [75, 62], color: '#2f6a3e', weight: 1.2 },
};

// Feed names that should be planted on another mapped zone, e.g. { 'Some Sub-area': 'Feralas' }.
// Anything neither in ZONES nor here is listed under the map as off the map.
export const ZONE_ALIASES: Record<string, string> = {};
