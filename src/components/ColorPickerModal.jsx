import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import Slider from './Slider';
import PrimaryButton from './PrimaryButton';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';
import { hexToHsv, hsvToHex } from '../utils/drawingUtils';

const HUES = ['#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF', '#FF0000'];

export default function ColorPickerModal({ visible, initial, onCancel, onPick }) {
  const [h, setH] = useState(0);
  const [s, setS] = useState(1);
  const [v, setV] = useState(1);

  useEffect(() => {
    if (visible) {
      const c = hexToHsv(initial);
      setH(c.h);
      setS(c.s || 0.8);
      setV(c.v || 1);
    }
  }, [visible, initial]);

  const hex = hsvToHex(h, s, v);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Make your own color</Text>
          <View style={[styles.preview, { backgroundColor: hex }]} />
          <Text style={styles.hex}>{hex}</Text>
          <Text style={styles.label}>Color</Text>
          <Slider value={h} min={0} max={360} onChange={setH} colors={HUES} color={hex} />
          <Text style={styles.label}>Brightness of color</Text>
          <Slider value={s} min={0} max={1} onChange={setS} colors={['#FFFFFF', hsvToHex(h, 1, 1)]} color={hex} />
          <Text style={styles.label}>Light / Dark</Text>
          <Slider value={v} min={0} max={1} onChange={setV} colors={['#000000', hsvToHex(h, s, 1)]} color={hex} />
          <View style={styles.row}>
            <PrimaryButton title="Cancel" color={theme.textSoft} onPress={onCancel} style={{ flex: 1 }} />
            <PrimaryButton title="Use" color={theme.green} onPress={() => onPick(hex)} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.55)', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 20 },
  title: { ...typography.title, color: theme.text, textAlign: 'center' },
  preview: { height: 70, borderRadius: radius.md, marginTop: 14, borderWidth: 2, borderColor: '#E4DCF7' },
  hex: { textAlign: 'center', color: theme.textSoft, fontWeight: '700', marginTop: 6 },
  label: { color: theme.text, fontWeight: '700', marginTop: 10 },
  row: { flexDirection: 'row', gap: 12, marginTop: 18 },
});
