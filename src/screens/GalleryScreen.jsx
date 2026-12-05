import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, Image, Modal, Alert, ActivityIndicator, useWindowDimensions, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppHeader from '../components/AppHeader';
import PictureCard from '../components/PictureCard';
import PrimaryButton from '../components/PrimaryButton';
import TextPromptModal from '../components/TextPromptModal';
import { listDrawings, renameDrawing, deleteDrawing } from '../storage/drawingStorage';
import { shareImage, saveToPhone } from '../utils/exportUtils';
import { clearDraft, draftKey } from '../utils/draftStore';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';

export default function GalleryScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const cardW = (width - 16 * 3) / 2;
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);
  const [sel, setSel] = useState(null);
  const [renaming, setRenaming] = useState(false);

  const load = useCallback(async () => {
    try {
      setItems(await listDrawings());
      setError(false);
    } catch (e) {
      setError(true);
      setItems([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const open = (d) => {
    setSel(null);
    if (d.templateId) navigation.navigate('Drawing', { templateId: d.templateId, drawingId: d.id });
    else navigation.navigate('FreeDraw', { drawingId: d.id });
  };

  const confirmDelete = (d) =>
    Alert.alert('Delete drawing?', `"${d.name}" hamesha ke liye hat jayegi.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteDrawing(d.id);
          clearDraft(draftKey({ drawingId: d.id }));
          setSel(null);
          load();
        },
      },
    ]);

  const doRename = async (text) => {
    if (sel) {
      await renameDrawing(sel.id, text);
      setSel({ ...sel, name: text.trim() || sel.name });
      load();
    }
    setRenaming(false);
  };

  return (
    <View style={styles.root}>
      <AppHeader title="My Gallery" onBack={() => navigation.goBack()} />
      {items === null ? (
        <ActivityIndicator size="large" color={theme.purple} style={{ marginTop: 60 }} />
      ) : items.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.big}>{error ? '😕' : '🖼️'}</Text>
          <Text style={styles.title}>{error ? 'Gallery load nahi hui' : 'No drawings yet'}</Text>
          <Text style={styles.sub}>{error ? 'Thodi der baad dobara try karo.' : 'Kuch draw ya color karke Save dabao, wo yahan dikhega!'}</Text>
          <PrimaryButton title="Start Free Draw" icon="✏️" color={theme.pink} onPress={() => navigation.navigate('FreeDraw')} style={{ marginTop: 18 }} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(d) => d.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 16 }}
          contentContainerStyle={{ padding: 16, gap: 16 }}
          renderItem={({ item }) => (
            <PictureCard width={cardW} title={item.name} subtitle={new Date(item.updatedAt).toLocaleDateString()} accent={theme.purple} onPress={() => setSel(item)}>
              <Image source={{ uri: item.image }} style={{ width: cardW - 22, height: cardW - 22 }} />
            </PictureCard>
          )}
        />
      )}

      <Modal visible={!!sel && !renaming} transparent animationType="fade" onRequestClose={() => setSel(null)}>
        <View style={styles.overlay}>
          {sel ? (
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle} numberOfLines={1}>{sel.name}</Text>
              <Image source={{ uri: sel.image }} style={{ width: Math.min(width - 90, 300), height: Math.min(width - 90, 300), borderRadius: radius.md, alignSelf: 'center', borderWidth: 2, borderColor: '#E4DCF7' }} />
              <View style={{ gap: 8, marginTop: 14 }}>
                <PrimaryButton title="Continue Editing" icon="✏️" color={theme.purple} onPress={() => open(sel)} small />
                <View style={styles.row}>
                  <PrimaryButton title="Rename" icon="📝" color={theme.orange} onPress={() => setRenaming(true)} style={{ flex: 1 }} small />
                  <PrimaryButton title="Delete" icon="🗑️" color="#E53935" onPress={() => confirmDelete(sel)} style={{ flex: 1 }} small />
                </View>
                <View style={styles.row}>
                  <PrimaryButton title="Share" icon="📤" color={theme.blue} onPress={() => shareImage(sel.image)} style={{ flex: 1 }} small />
                  <PrimaryButton title="To Phone" icon="📱" color={theme.green} onPress={async () => { if (await saveToPhone(sel.image)) Alert.alert('Saved!', 'Phone ki Photos me save ho gayi.'); }} style={{ flex: 1 }} small />
                </View>
                <PrimaryButton title="Close" color={theme.textSoft} onPress={() => setSel(null)} small />
              </View>
            </View>
          ) : null}
        </View>
      </Modal>

      <TextPromptModal visible={renaming} title="Rename drawing" initial={sel ? sel.name : ''} confirmLabel="Save" onConfirm={doRename} onCancel={() => setRenaming(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  big: { fontSize: 80 },
  title: { ...typography.title, color: theme.text, marginTop: 8 },
  sub: { ...typography.body, color: theme.textSoft, textAlign: 'center', marginTop: 6 },
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.6)', justifyContent: 'center', padding: 20 },
  sheet: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 18 },
  sheetTitle: { ...typography.title, color: theme.text, textAlign: 'center', marginBottom: 10 },
  row: { flexDirection: 'row', gap: 8 },
});
