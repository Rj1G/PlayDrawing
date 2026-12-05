import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';
import { playTap } from '../utils/sound';

export default function PrimaryButton({ title, icon, onPress, color = theme.purple, style, small }) {
  return (
    <Pressable
      onPress={() => {
        playTap();
        if (onPress) onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.btn,
        small && { minHeight: 48 },
        { backgroundColor: color, transform: [{ scale: pressed ? 0.96 : 1 }] },
        style,
      ]}
    >
      <View style={styles.row}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={[styles.text, small && { fontSize: 16 }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    minHeight: 64,
    borderRadius: radius.lg,
    paddingHorizontal: 20,
    justifyContent: 'center',
    shadowColor: theme.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 28, marginRight: 10 },
  text: { ...typography.button, color: theme.white },
});
