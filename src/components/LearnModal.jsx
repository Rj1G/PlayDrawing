import React, { useMemo } from 'react';
import { Modal, View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import TemplateThumb from './TemplateThumb';
import PrimaryButton from './PrimaryButton';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';
import { playTap } from '../utils/sound';

// Bachchon ke liye: reference picture + naam + Hindi naam + fact + rang chips.
export default function LearnModal({ visible, template, onClose, onPickColor }) {
  const colors = useMemo(() => {
    if (!template || !template.learn) return [];
    return [...new Set(template.shapes.map((s) => s.c).filter((c) => c && c !== '#FFFFFF'))].slice(0, 16);
  }, [template]);
  if (!template) return null;
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 6 }}>
            <Text style={styles.name}>{template.name}</Text>
            {template.hi ? <Text style={styles.hi}>{template.hi}</Text> : null}
            <View style={styles.pic}>
              <TemplateThumb template={template} size={250} guide={!!template.learn} colored={!template.learn} />
            </View>
            {!template.learn ? <Text style={styles.note}>Ye sirf ek rang ka idea hai. Apne favourite rang use karo!</Text> : null}
            {template.fact ? <Text style={styles.fact}>{template.fact}</Text> : null}
            {colors.length ? (
              <>
                <Text style={styles.sub}>Colours to use (tap one to pick):</Text>
                <View style={styles.chips}>
                  {colors.map((c) => (
                    <Pressable
                      key={c}
                      onPress={() => {
                        playTap();
                        onPickColor(c);
                      }}
                      style={[styles.chip, { backgroundColor: c }]}
                      accessibilityLabel={`Use colour ${c}`}
                    />
                  ))}
                </View>
              </>
            ) : null}
          </ScrollView>
          <PrimaryButton title="Start Colouring" icon="🎨" color={theme.green} onPress={onClose} style={{ marginTop: 10 }} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.6)', justifyContent: 'center', padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 16, maxHeight: '92%' },
  name: { ...typography.title, color: theme.text, textAlign: 'center' },
  hi: { fontSize: 24, fontWeight: '800', color: theme.purpleDark, marginTop: 2 },
  pic: { marginTop: 10, borderRadius: radius.md, overflow: 'hidden', borderWidth: 3, borderColor: '#D9CCF7' },
  note: { fontSize: 13, color: theme.textSoft, marginTop: 8, textAlign: 'center' },
  fact: { ...typography.body, color: theme.text, textAlign: 'center', marginTop: 12, lineHeight: 22 },
  sub: { fontWeight: '800', color: theme.textSoft, marginTop: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 8 },
  chip: { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: 'rgba(0,0,0,0.15)' },
});
