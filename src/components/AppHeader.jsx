import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme/colors';
import { typography } from '../theme/typography';

export default function AppHeader({ title, onBack, right, wide }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 8 }]}>
      <View style={[styles.side, wide && { width: 104 }]}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.backBtn} accessibilityLabel="Back">
            <Text style={styles.backText}>←</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <View style={[styles.side, { alignItems: 'flex-end' }, wide && { width: 104 }]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: theme.purple,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  side: { width: 52 },
  title: { flex: 1, textAlign: 'center', color: theme.white, ...typography.title },
  backBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
  },
  backText: { color: theme.white, fontSize: 26, fontWeight: '800' },
});
