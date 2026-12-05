export const ACHIEVEMENTS = [
  { id: 'first_drawing', title: 'First Drawing', desc: 'Save your first free drawing', icon: '🎨', goal: 1, value: (s) => s.free, check: (s) => s.free >= 1 },
  { id: 'first_coloring', title: 'First Coloring', desc: 'Save your first colored picture', icon: '🖍️', goal: 1, value: (s) => s.colored, check: (s) => s.colored >= 1 },
  { id: 'five_drawings', title: '5 Drawings Completed', desc: 'Save 5 free drawings', icon: '✏️', goal: 5, value: (s) => s.free, check: (s) => s.free >= 5 },
  { id: 'ten_colored', title: '10 Pictures Colored', desc: 'Save 10 colored pictures', icon: '🌈', goal: 10, value: (s) => s.colored, check: (s) => s.colored >= 10 },
  { id: 'creative_artist', title: 'Creative Artist', desc: 'Save 20 artworks in total', icon: '🌟', goal: 20, value: (s) => s.free + s.colored, check: (s) => s.free + s.colored >= 20 },
  { id: 'master_artist', title: 'Master Artist', desc: 'Save 50 artworks in total', icon: '👑', goal: 50, value: (s) => s.free + s.colored, check: (s) => s.free + s.colored >= 50 },
];
