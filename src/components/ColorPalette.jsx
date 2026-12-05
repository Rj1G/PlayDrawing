import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/colors';

export default function ColorPalette({ colors, selected, onSelect, onCustom }) {
  const inPalette = colors.some((c) => c.hex.toLowerCase() === (selected || '').toLowerCase());
  return (
    <View style={styles.wrap}>
      {colors.map((c) => {
        const on = c.hex.toLowerCase() === (selected || '').toLowerCase();
        return (
          <Pressable
            key={c.hex}
            onPress={() => onSelect(c.hex)}
            accessibilityLabel={c.name}
            style={[styles.dot, { backgroundColor: c.hex }, c.hex === '#FFFFFF' && styles.light, on && styles.on]}
          />
        );
      })}
      {!inPalette ? <View style={[styles.dot, { backgroundColor: selected }, styles.on]} /> : null}
      <Pressable onPress={onCustom} accessibilityLabel="Custom color" style={[styles.dot, styles.custom]}>
        <Text style={{ fontSize: 20 }}>🎨</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  dot: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: 'rgba(0,0,0,0.08)', alignItems: 'center', justifyContent: 'center' },
  light: { borderColor: '#CFC8E6' },
  on: { borderWidth: 4, borderColor: theme.purple, transform: [{ scale: 1.12 }] },
  custom: { backgroundColor: '#fff', borderColor: theme.purple, borderStyle: 'dashed' },
});
