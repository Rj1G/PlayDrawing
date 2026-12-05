import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { theme, radius } from '../theme/colors';
import { TOOLS } from '../utils/drawingUtils';
import { playTap } from '../utils/sound';

function ActionButton({ icon, label, onPress, disabled, color }) {
  return (
    <Pressable
      onPress={() => {
        playTap();
        onPress();
      }}
      disabled={disabled}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.action, { backgroundColor: color || '#fff' }, disabled && { opacity: 0.35 }, pressed && { transform: [{ scale: 0.95 }] }]}
    >
      <Text style={styles.actionIcon}>{icon}</Text>
      <Text style={[styles.actionLabel, color && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

export default function DrawingToolbar({ tool, onTool, canUndo, canRedo, onUndo, onRedo, onClear, onSave, onShare, clearLabel }) {
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tools}>
        {TOOLS.map((t) => {
          const on = t.id === tool;
          return (
            <Pressable
              key={t.id}
              onPress={() => {
                playTap();
                onTool(t.id);
              }}
              accessibilityLabel={t.label}
              style={[styles.tool, on && styles.toolOn]}
            >
              <Text style={styles.toolIcon}>{t.icon}</Text>
              <Text style={[styles.toolLabel, on && { color: '#fff' }]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.actions}>
        <ActionButton icon="↩️" label="Undo" onPress={onUndo} disabled={!canUndo} />
        <ActionButton icon="↪️" label="Redo" onPress={onRedo} disabled={!canRedo} />
        <ActionButton icon="🗑️" label={clearLabel} onPress={onClear} />
        <ActionButton icon="💾" label="Save" onPress={onSave} color={theme.green} />
        <ActionButton icon="📤" label="Share" onPress={onShare} color={theme.blue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tools: { gap: 8, paddingVertical: 4, paddingHorizontal: 2 },
  tool: { width: 66, height: 70, borderRadius: radius.md, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 2, shadowColor: theme.shadow, shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  toolOn: { backgroundColor: theme.purple },
  toolIcon: { fontSize: 28 },
  toolLabel: { fontSize: 11, fontWeight: '800', color: theme.text, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 6, marginTop: 10 },
  action: { flex: 1, height: 58, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', elevation: 2, shadowColor: theme.shadow, shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  actionIcon: { fontSize: 22 },
  actionLabel: { fontSize: 11, fontWeight: '800', color: theme.text },
});
