export const categories = [
  { id: 'family', name: 'My Family', emoji: '🏠', color: '#EC407A', bg: '#FCE4EC', learn: true },
  { id: 'historical', name: 'Historical Places', emoji: '🕌', color: '#EF6C00', bg: '#FFF3E0', learn: true },
  { id: 'gods', name: 'Gods', emoji: '🙏', color: '#FF8F00', bg: '#FFF8E1', learn: true },
  { id: 'natural', name: 'Natural Things', emoji: '🌄', color: '#2E7D32', bg: '#E8F5E9', learn: true },
  { id: 'freedom', name: 'Freedom Fighters', emoji: '🇮🇳', color: '#F57C00', bg: '#FFF3E0', learn: true },
  { id: 'military', name: 'Army, Navy & Air Force', emoji: '⚓', color: '#455A64', bg: '#ECEFF1', learn: true },
  { id: 'animals', name: 'Animals', emoji: '🐶', color: '#FF9F43', bg: '#FFF1E0' },
  { id: 'birds', name: 'Birds', emoji: '🐦', color: '#3FA9F5', bg: '#E3F3FF' },
  { id: 'flowers', name: 'Flowers', emoji: '🌸', color: '#FF6FB5', bg: '#FFE6F2' },
  { id: 'fruits', name: 'Fruits', emoji: '🍎', color: '#FF5252', bg: '#FFE7E7' },
  { id: 'vegetables', name: 'Vegetables', emoji: '🥕', color: '#4CD27A', bg: '#E2F8EA' },
  { id: 'vehicles', name: 'Cars & Vehicles', emoji: '🚗', color: '#7C4DFF', bg: '#ECE6FF' },
  { id: 'dinosaurs', name: 'Dinosaurs', emoji: '🦖', color: '#66BB6A', bg: '#E8F5E9' },
  { id: 'sea', name: 'Sea Animals', emoji: '🐠', color: '#26C6DA', bg: '#E0F7FA' },
  { id: 'cartoons', name: 'Cartoon Friends', emoji: '🤖', color: '#AB47BC', bg: '#F5E6F8' },
  { id: 'nature', name: 'Nature', emoji: '🌳', color: '#8BC34A', bg: '#F1F8E4' },
  { id: 'space', name: 'Space', emoji: '🚀', color: '#5C6BC0', bg: '#E8EAF6' },
  { id: 'unicorns', name: 'Unicorns & Magic', emoji: '🦄', color: '#E040FB', bg: '#FBE7FF' },
  { id: 'shapes', name: 'Shapes & Numbers', emoji: '⭐', color: '#FFB300', bg: '#FFF6D9' },
];

export const getCategory = (id) => categories.find((c) => c.id === id) || null;
