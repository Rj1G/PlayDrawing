export const categories = [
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
