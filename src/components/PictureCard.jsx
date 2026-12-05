import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { theme, radius } from '../theme/colors';
import { playTap } from '../utils/sound';

// Category / template / gallery sab ke liye ek hi card.
export default function PictureCard({ title, subtitle, bg = '#fff', accent = theme.purple, badge, onPress, onLongPress, width, children }) {
  return (
    <Pressable
      onPress={() => {
        playTap();
        onPress && onPress();
      }}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [styles.card, { width, backgroundColor: bg, borderColor: accent, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <View style={styles.imageBox}>{children}</View>
      {badge ? <Text style={styles.badge}>{badge}</Text> : null}
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      {subtitle ? <Text style={styles.sub} numberOfLines={1}>{subtitle}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: 3, padding: 8, alignItems: 'center', elevation: 3, shadowColor: theme.shadow, shadowOpacity: 0.18, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  imageBox: { borderRadius: radius.md, overflow: 'hidden', backgroundColor: '#fff', alignSelf: 'stretch', alignItems: 'center' },
  badge: { position: 'absolute', top: 10, right: 12, fontSize: 24 },
  title: { marginTop: 8, fontSize: 16, fontWeight: '800', color: theme.text },
  sub: { fontSize: 12, fontWeight: '600', color: theme.textSoft, marginBottom: 2 },
});
