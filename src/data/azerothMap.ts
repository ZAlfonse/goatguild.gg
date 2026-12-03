// A pixel map of Kalimdor and the Eastern Kingdoms for the Field notes panel.
// Coastlines are polygons on a MAP_W x MAP_H grid, traced from a classic world map at about 10 px a
// cell (Riverglades, which the classic map lacks, is placed from WoW: Forever zone guides); FieldNotes.astro rasterizes them at build time and colors each land pixel by its nearest
// zone (`at`), so zone borders fall out of the point placement. `weight` shrinks or grows a zone's
// share of the land (small zones like Moonglade get < 1).

export const MAP_W = 130;
export const MAP_H = 118;

type Pt = [number, number];

export const COASTS: { continent: 'Kalimdor' | 'Eastern Kingdoms'; poly: Pt[] }[] = [
  {
    continent: 'Kalimdor',
    poly: [
      [22.9, 18.7], [23.6, 17.9], [27.1, 17.1], [30, 15.4], [32.1, 14.3], [37.1, 13.9], [40, 15], [42.9, 16.4], [44.6, 18.9],
      [44.6, 22.9], [45.1, 27.1], [44.6, 31.4], [46.4, 34.3], [50.7, 34.1], [53.2, 35.4], [54.6, 37.1], [52.9, 38.6], [50, 37.7],
      [47.1, 38.9], [46.4, 41.8], [49.3, 43.2], [47.9, 45.7], [45.4, 46.4], [45, 50], [44.3, 55.7], [42, 60], [37.5, 61.5],
      [37.1, 61.3], [36.1, 66.3], [35.7, 71.3], [38.6, 73.8], [40.4, 75.6], [39.6, 80.6], [40.4, 85.6], [40, 91.3], [38.9, 95.6],
      [40, 99.9], [41.4, 104.1], [43.6, 108.4], [45.7, 112.7], [42.9, 116.3], [28.6, 116.6], [17.9, 116.3], [10.7, 115.6], [6.4, 114.1],
      [5.7, 107], [5, 99.9], [6.1, 94.1], [5, 87.7], [4.3, 80.6], [3.6, 74.9], [1.8, 67.7], [2.1, 61.3], [4.3, 56.4],
      [5, 52.9], [4.3, 48.6], [5, 44.3], [7.9, 41.4], [10.7, 37.9], [14.3, 36.4], [17.1, 34.3], [17.9, 30], [19.3, 25.7],
      [21.4, 21.4],
    ],
  },
  // Teldrassil
  {
    continent: 'Kalimdor',
    poly: [
      [5.4, 4.3], [9.3, 2.1], [15, 2.5], [18.9, 6], [19.5, 11], [16.5, 15], [9.3, 15.9], [5.5, 13.5], [4.3, 9.3],
    ],
  },
  // Islands off Feralas
  {
    continent: 'Kalimdor',
    poly: [
      [1, 81.5], [3.5, 81.3], [4, 85], [1.5, 86],
    ],
  },
  {
    continent: 'Kalimdor',
    poly: [
      [0.5, 86.5], [3.5, 86.8], [4.3, 92], [3.5, 96.5], [0.8, 97],
    ],
  },
  // Lordaeron
  {
    continent: 'Eastern Kingdoms',
    poly: [
      [67.8, 22.1], [71.7, 20], [77.4, 19.3], [82.4, 17.5], [89.6, 17.1], [95.3, 17.1], [100.3, 14.3], [101, 10.7], [101.7, 5.7],
      [103.9, 2.9], [107.4, 1.4], [111, 1.1], [113.1, 2.9], [115.3, 4.3], [117.4, 3.6], [118.9, 6.4], [116.7, 8.6], [115.3, 12.1],
      [117.4, 14.3], [120.3, 18.6], [119.6, 23.6], [116.7, 25.7], [112.4, 27.9], [107.4, 29.3], [103.9, 31.4], [103.1, 34.3], [103.9, 37.1],
      [102.4, 40], [101, 42.9], [99.6, 45.7], [98.1, 47.9], [93.1, 48.2], [88.1, 47.9], [84.6, 45.7], [80.3, 42.9], [77.4, 42.9],
      [75.3, 44.3], [73.9, 49.3], [71, 50.4], [69.6, 47.1], [69.9, 42.1], [71.7, 37.1], [70.3, 34.3], [68.9, 28.6], [67.8, 25],
    ],
  },
  // Khaz Modan and Azeroth, south of the Thandol Span
  {
    continent: 'Eastern Kingdoms',
    poly: [
      [85.3, 50], [91, 48.6], [96.7, 48.6], [100.3, 49.3], [101, 58.4], [103.1, 59.9], [106, 62.7], [107.4, 66.3], [108.1, 69.9],
      [109.6, 73.4],
      // Riverglades, new in Forever: east of Redridge, south of the Badlands. Not on the classic map, so
      // this coast is a guess at its size (about Stranglethorn's) rather than a tracing.
      [113, 72.6], [117.5, 72.8], [121.5, 74.5], [124.5, 77], [126.5, 80.5], [127, 84.5], [125.5, 88.5],
      [122, 91.5], [118, 92.5], [115, 91.5], [113.9, 90.6], [113.1, 94.1], [111, 97], [108.1, 99.9],
      [103.9, 100.6], [99.6, 101.3], [95.3, 101.3], [93.1, 102.7], [92.4, 106.3], [91, 108.4], [87.4, 109.9], [83.9, 111.3], [81, 114.1],
      [78.9, 115.6], [76.7, 114.1], [77.4, 110.6], [79.6, 107], [78.1, 103.4], [73.9, 97.7], [71.7, 95.6], [70.3, 92.7], [71, 88.4],
      [73.1, 86.3], [75.3, 84.1], [74.6, 80.6], [75.3, 75.6], [74.6, 71.3], [73.9, 67], [74, 61], [76, 58.5], [81, 57.5],
      [83.9, 55.7], [84.6, 52.1],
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
  'Teldrassil': { at: [12.5, 8.5], color: '#3f6b4a' },
  'Darkshore': { at: [22.2, 24], color: '#3d5a52', weight: 0.8 },
  'Moonglade': { at: [29.5, 19.2], color: '#4f7a5e', weight: 0.5 },
  'Winterspring': { at: [39.5, 24], color: '#8c9db5' },
  'Felwood': { at: [23.5, 32], color: '#4d5a32' },
  'Mount Hyjal': { at: [35, 34], color: '#4a6e4e', weight: 0.75 }, // new in Forever: south of Winterspring, above Felwood
  'Ashenvale': { at: [25, 45], color: '#35604a' },
  'Azshara': { at: [45, 39], color: '#7a5a78', weight: 0.9 },
  'Stonetalon Mountains': { at: [14, 52], color: '#6b6352' },
  'Desolace': { at: [9, 66], color: '#7a7262' },
  'The Barrens': { at: [29.5, 65], color: '#9a8650', weight: 1.2 },
  'Durotar': { at: [40.5, 55], color: '#a0603e', weight: 0.65 },
  'Mulgore': { at: [19, 70], color: '#7d8c48', weight: 0.9 },
  "Shen'dralas": { at: [16, 77.5], color: '#5e6e58', weight: 0.65 }, // new in Forever: south of Desolace
  'Dustwallow Marsh': { at: [35.5, 78], color: '#4a6052', weight: 0.85 },
  'Feralas': { at: [11.5, 83], color: '#3e6a3a' },
  'Thousand Needles': { at: [29, 88.5], color: '#a07a52' },
  'Tanaris': { at: [35, 102], color: '#c2a46a' },
  "Un'Goro Crater": { at: [24, 97.5], color: '#4f7a3a', weight: 0.85 },
  'Silithus': { at: [12, 103], color: '#a8905a' },
  // Eastern Kingdoms
  'Tirisfal Glades': { at: [75, 23], color: '#5a6a4a' },
  'Western Plaguelands': { at: [88.5, 21], color: '#6a6a44' },
  'Eastern Plaguelands': { at: [107, 21], color: '#6e5e4a', weight: 1.1 },
  'Silverpine Forest': { at: [72.5, 37], color: '#3f5a50' },
  'Alterac Mountains': { at: [84, 31], color: '#8a96aa', weight: 0.75 },
  'Hillsbrad Foothills': { at: [84, 39.5], color: '#5e7a44', weight: 0.85 },
  'The Hinterlands': { at: [98, 34.5], color: '#4a7a46' },
  'Arathi Highlands': { at: [93.5, 44.5], color: '#7c8250', weight: 0.85 },
  'Wetlands': { at: [92.5, 54], color: '#4c6a5a' },
  'Dun Morogh': { at: [79, 63], color: '#9aa8bc' },
  'Loch Modan': { at: [101.5, 63], color: '#6a8a4a', weight: 0.85 },
  'Searing Gorge': { at: [89, 71], color: '#8a4a32', weight: 0.8 },
  'Badlands': { at: [103.5, 71], color: '#a8784a', weight: 0.85 },
  'Burning Steppes': { at: [96, 77.5], color: '#6e3a30', weight: 0.9 },
  'Elwynn Forest': { at: [81, 83.5], color: '#4e8048' },
  'Redridge Mountains': { at: [103, 83], color: '#8a6648', weight: 0.8 },
  'Riverglades': { at: [119.5, 82], color: '#4f7a6a', weight: 1.05 },
  'Westfall': { at: [74, 91.5], color: '#a8984e', weight: 0.8 },
  'Duskwood': { at: [83.5, 90.5], color: '#33473e', weight: 0.9 },
  'Deadwind Pass': { at: [91, 93], color: '#5a5650', weight: 0.5 },
  'Swamp of Sorrows': { at: [106, 90], color: '#3e5a4a', weight: 0.75 },
  'Blasted Lands': { at: [102, 97.5], color: '#8a4436', weight: 0.8 },
  'Stranglethorn Vale': { at: [84, 104], color: '#2f6a3e', weight: 1.15 },
};

// Feed names that should be planted on another mapped zone, e.g. { 'Some Sub-area': 'Feralas' }.
// Anything neither in ZONES nor here is listed under the map as off the map.
export const ZONE_ALIASES: Record<string, string> = {};
