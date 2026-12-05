import React, { useState } from 'react';
import { View, Text, Switch, Modal, ScrollView, Alert, StyleSheet } from 'react-native';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';
import Slider from '../components/Slider';
import { useSettings } from '../context/SettingsContext';
import { clearGallery } from '../storage/drawingStorage';
import { clearAllDrafts } from '../utils/draftStore';
import { SIZE_MIN, SIZE_MAX } from '../utils/drawingUtils';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';

const ABOUT = 'Ginni — Draw • Color • Create!\n\nVersion 1.0.0\n\nGinni ek bachchon ka drawing aur coloring studio hai. Free draw karo, 60 pictures color karo, apni art save aur share karo. Sab kuch offline chalta hai.';
const PRIVACY = 'Ginni aapki koi personal jaankari collect nahi karta.\n\n• Koi account ya login nahi.\n• Koi advertisement ya tracking nahi.\n• Aapki drawings sirf aapke device par save hoti hain.\n• Photos permission sirf tab maangi jati hai jab aap "Save to Phone" dabate ho.';

function Row({ label, hint, children }) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      </View>
      {children}
    </View>
  );
}

export default function SettingsScreen({ navigation }) {
  const { settings, update } = useSettings();
  const [info, setInfo] = useState(null);

  const onClear = () =>
    Alert.alert('Clear gallery?', 'Saari saved drawings hamesha ke liye delete ho jayengi.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete all',
        style: 'destructive',
        onPress: async () => {
          try {
            await clearGallery();
            clearAllDrafts();
            Alert.alert('Done', 'Gallery khaali ho gayi.');
          } catch (e) {
            Alert.alert('Oops', 'Gallery clear nahi ho payi.');
          }
        },
      },
    ]);

  return (
    <View style={styles.root}>
      <AppHeader title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Row label="🔊 Sound" hint="Button aur reward sounds">
          <Switch value={settings.sound} onValueChange={(v) => update({ sound: v })} trackColor={{ true: theme.purple }} />
        </Row>
        <Row label="🎵 Music" hint="Soft background music">
          <Switch value={settings.music} onValueChange={(v) => update({ music: v })} trackColor={{ true: theme.purple }} />
        </Row>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>🖌️ Brush size: {settings.brushSize}</Text>
            <Slider value={settings.brushSize} min={SIZE_MIN} max={SIZE_MAX} onChange={(v) => update({ brushSize: Math.round(v) })} />
          </View>
        </View>
        <PrimaryButton title="Clear Gallery" icon="🗑️" color="#E53935" onPress={onClear} small />
        <PrimaryButton title="About Ginni" icon="ℹ️" color={theme.blue} onPress={() => setInfo({ title: 'About Ginni', text: ABOUT })} small />
        <PrimaryButton title="Privacy" icon="🔒" color={theme.green} onPress={() => setInfo({ title: 'Privacy', text: PRIVACY })} small />
      </ScrollView>

      <Modal visible={!!info} transparent animationType="fade" onRequestClose={() => setInfo(null)}>
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Text style={styles.title}>{info ? info.title : ''}</Text>
            <Text style={styles.body}>{info ? info.text : ''}</Text>
            <PrimaryButton title="OK" color={theme.purple} onPress={() => setInfo(null)} style={{ marginTop: 16 }} small />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: radius.lg, padding: 16, borderWidth: 3, borderColor: '#E4DCF7' },
  label: { ...typography.subtitle, color: theme.text, fontWeight: '800' },
  hint: { fontSize: 13, color: theme.textSoft, fontWeight: '600' },
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.55)', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 20 },
  title: { ...typography.title, color: theme.text, textAlign: 'center' },
  body: { ...typography.body, color: theme.text, marginTop: 12, lineHeight: 22 },
});
