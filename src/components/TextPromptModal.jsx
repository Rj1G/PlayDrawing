import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, StyleSheet } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';

export default function TextPromptModal({ visible, title, initial, confirmLabel = 'OK', onConfirm, onCancel }) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (visible) setText(initial || '');
  }, [visible, initial]);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <TextInput value={text} onChangeText={setText} maxLength={30} style={styles.input} placeholder="Name" selectTextOnFocus autoFocus />
          <View style={styles.row}>
            <PrimaryButton title="Cancel" color={theme.textSoft} onPress={onCancel} style={{ flex: 1 }} small />
            <PrimaryButton title={confirmLabel} color={theme.green} onPress={() => onConfirm(text)} style={{ flex: 1 }} small />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.55)', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 20 },
  title: { ...typography.title, color: theme.text, textAlign: 'center' },
  input: { marginTop: 14, borderWidth: 2, borderColor: '#D9CCF7', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 10, fontSize: 18, color: theme.text },
  row: { flexDirection: 'row', gap: 12, marginTop: 16 },
});
