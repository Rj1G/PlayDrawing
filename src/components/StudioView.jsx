import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, ActivityIndicator, Modal, TextInput, useWindowDimensions, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppHeader from './AppHeader';
import DrawingCanvas from './DrawingCanvas';
import DrawingToolbar from './DrawingToolbar';
import ColorPalette from './ColorPalette';
import ColorPickerModal from './ColorPickerModal';
import Slider from './Slider';
import PrimaryButton from './PrimaryButton';
import Celebration from './Celebration';
import LearnModal from './LearnModal';
import useDrawingDoc from '../hooks/useDrawingDoc';
import { useSettings } from '../context/SettingsContext';
import { PALETTE } from '../data/colors';
import { getTemplate } from '../data/templates';
import { getRender } from '../utils/geometry';
import { emptyDoc, SIZE_MIN, SIZE_MAX } from '../utils/drawingUtils';
import { draftKey, getDraft, setDraft, clearDraft } from '../utils/draftStore';
import { shareImage, saveToPhone } from '../utils/exportUtils';
import { saveDrawing, getDrawingMeta, loadDrawingDoc } from '../storage/drawingStorage';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';

// Drawing Studio: DrawingScreen (template) aur FreeDrawScreen dono isi ko use karte hain.
export default function StudioView({ navigation, templateId = null, drawingId = null }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { settings } = useSettings();
  const template = useMemo(() => (templateId ? getTemplate(templateId) : null), [templateId]);
  const render = useMemo(() => (template ? getRender(template) : null), [template]);

  const h = useDrawingDoc(emptyDoc());
  const { doc, canUndo, canRedo, dirty } = h;

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [tool, setTool] = useState(template ? 'fill' : 'brush');
  const [color, setColor] = useState('#E53935');
  const [brushSize, setBrushSize] = useState(settings.brushSize || 10);
  const [opacity, setOpacity] = useState(1);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [name, setName] = useState(template ? template.name : 'My Drawing');
  const [currentId, setCurrentId] = useState(drawingId);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const [unlocked, setUnlocked] = useState(null);
  const [learnOpen, setLearnOpen] = useState(false);

  const canvasRef = useRef(null);
  const draftActive = useRef(false);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  // ---- load: draft (unsaved kaam) > saved drawing > blank ----
  useEffect(() => {
    let alive = true;
    (async () => {
      const draft = getDraft(draftKey({ drawingId, templateId }));
      if (draft) {
        h.load(draft);
        draftActive.current = true;
        if (drawingId) {
          const m = await getDrawingMeta(drawingId).catch(() => null);
          if (m && alive) setName(m.name);
        }
      } else if (drawingId) {
        try {
          const [meta, saved] = await Promise.all([getDrawingMeta(drawingId), loadDrawingDoc(drawingId)]);
          if (!alive) return;
          h.load(saved);
          if (meta) setName(meta.name);
        } catch (e) {
          if (alive) setLoadError(true);
        }
      }
      if (alive) setReady(true);
    })();
    return () => {
      alive = false;
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- unmount par unsaved kaam draft me rakho ----
  const latest = useRef({});
  latest.current = { dirty, doc, currentId, templateId, ready };
  useEffect(
    () => () => {
      const l = latest.current;
      if (!l.ready) return;
      const key = draftKey({ drawingId: l.currentId, templateId: l.templateId });
      if (l.dirty || draftActive.current) setDraft(key, l.doc);
    },
    []
  );

  const capture = () => canvasRef.current.capture({ format: 'png', quality: 1, result: 'tmpfile', width: 720, height: 720 });

  const afterSaved = (meta) => {
    h.markSaved();
    draftActive.current = false;
    clearDraft(draftKey({ drawingId, templateId }));
    clearDraft(draftKey({ drawingId: meta.id, templateId }));
    setCurrentId(meta.id);
  };

  const onSaveGallery = async () => {
    setBusy(true);
    try {
      const uri = await capture();
      const res = await saveDrawing({ id: currentId, name, templateId, doc: h.getDoc(), thumbTmpUri: uri });
      afterSaved(res.meta);
      setSaveOpen(false);
      showToast('Saved to My Gallery ✅');
      if (res.unlocked.length) setUnlocked(res.unlocked);
    } catch (e) {
      Alert.alert('Could not save', String((e && e.message) || e));
    } finally {
      setBusy(false);
    }
  };

  const onSavePhone = async () => {
    setBusy(true);
    try {
      const uri = await capture();
      if (await saveToPhone(uri)) {
        setSaveOpen(false);
        showToast('Saved to phone Photos 📱');
      }
    } catch (e) {
      Alert.alert('Could not save', String((e && e.message) || e));
    } finally {
      setBusy(false);
    }
  };

  const onShare = async () => {
    setBusy(true);
    try {
      await shareImage(await capture());
    } catch (e) {
      Alert.alert('Could not share', String((e && e.message) || e));
    } finally {
      setBusy(false);
    }
  };

  const onClear = () =>
    Alert.alert(template ? 'Reset picture?' : 'Clear canvas?', 'Sab kuch hat jayega. Chaho to Undo se wapas la sakte ho.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Yes, clear', style: 'destructive', onPress: h.clearAll },
    ]);

  const size = Math.floor(Math.min(width - 20, Math.max(240, height - insets.top - 80 - 340)));
  const dimmed = tool === 'fill' || tool === 'eraser';

  if (loadError) {
    return (
      <View style={styles.root}>
        <AppHeader title="Oops" onBack={() => navigation.goBack()} />
        <View style={styles.center}>
          <Text style={styles.big}>😕</Text>
          <Text style={styles.msg}>Ye drawing khul nahi paayi. Shayad file delete ho gayi.</Text>
          <PrimaryButton title="Go back" onPress={() => navigation.goBack()} style={{ marginTop: 16 }} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader
        title={template ? template.name : 'Free Draw'}
        onBack={() => navigation.goBack()}
        wide
        right={
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {template ? (
              <Pressable onPress={() => setLearnOpen(true)} style={styles.headBtn} accessibilityLabel="Learn">
                <Text style={{ fontSize: 22 }}>💡</Text>
              </Pressable>
            ) : null}
            <Pressable onPress={() => setSaveOpen(true)} style={styles.headBtn} accessibilityLabel="Save">
              <Text style={{ fontSize: 22 }}>💾</Text>
            </Pressable>
          </View>
        }
      />
      <View style={styles.canvasWrap}>
        {ready ? (
          <View style={styles.canvasBorder}>
            <DrawingCanvas
              ref={canvasRef}
              size={size}
              doc={doc}
              render={render}
              tool={tool}
              color={color}
              brushSize={brushSize}
              opacity={opacity}
              onStroke={h.addStroke}
              onFill={(key) => h.fillRegion(key, color)}
              onEraseStrokes={h.removeStrokes}
              onEraseFill={h.clearFill}
            />
          </View>
        ) : (
          <ActivityIndicator size="large" color={theme.purple} style={{ height: size }} />
        )}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 12, paddingBottom: insets.bottom + 20 }}>
        <DrawingToolbar
          tool={tool}
          onTool={setTool}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={h.undo}
          onRedo={h.redo}
          onClear={onClear}
          onSave={() => setSaveOpen(true)}
          onShare={onShare}
          clearLabel={template ? 'Reset' : 'Clear'}
        />
        <View style={styles.sliderRow}>
          <Text style={styles.sliderLabel}>Size</Text>
          <View style={{ flex: 1 }}>
            <Slider value={brushSize} min={SIZE_MIN} max={SIZE_MAX} onChange={(v) => setBrushSize(Math.round(v))} disabled={tool === 'fill'} />
          </View>
          <View style={styles.preview}>
            <View style={{ width: Math.max(4, brushSize * 0.8), height: Math.max(4, brushSize * 0.8), borderRadius: 40, backgroundColor: tool === 'eraser' ? '#ccc' : color }} />
          </View>
        </View>
        <View style={styles.sliderRow}>
          <Text style={styles.sliderLabel}>Opacity</Text>
          <View style={{ flex: 1 }}>
            <Slider value={opacity} min={0.1} max={1} onChange={(v) => setOpacity(Math.round(v * 20) / 20)} disabled={dimmed} />
          </View>
          <Text style={styles.pct}>{Math.round(opacity * 100)}%</Text>
        </View>
        <View style={{ marginTop: 10 }}>
          <ColorPalette colors={PALETTE} selected={color} onSelect={setColor} onCustom={() => setPickerOpen(true)} />
        </View>
        {template ? <Text style={styles.hint}>Tip: 💧 Fill se kisi bhi hisse par tap karo. 💡 dabao to sahi rang aur jaankari dikhegi.</Text> : null}
      </ScrollView>

      {toast ? (
        <View style={[styles.toast, { bottom: insets.bottom + 24 }]} pointerEvents="none">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      <ColorPickerModal visible={pickerOpen} initial={color} onCancel={() => setPickerOpen(false)} onPick={(c) => { setColor(c); setPickerOpen(false); }} />

      <Modal visible={saveOpen} transparent animationType="fade" onRequestClose={() => !busy && setSaveOpen(false)}>
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Save your art</Text>
            <TextInput value={name} onChangeText={setName} maxLength={30} style={styles.input} placeholder="Name your picture" />
            {busy ? (
              <ActivityIndicator size="large" color={theme.purple} style={{ marginVertical: 20 }} />
            ) : (
              <View style={{ gap: 10, marginTop: 14 }}>
                <PrimaryButton title={currentId ? 'Update in My Gallery' : 'Save to My Gallery'} icon="🖼️" color={theme.green} onPress={onSaveGallery} />
                <PrimaryButton title="Save to Phone Photos" icon="📱" color={theme.blue} onPress={onSavePhone} small />
                <PrimaryButton title="Cancel" color={theme.textSoft} onPress={() => setSaveOpen(false)} small />
              </View>
            )}
          </View>
        </View>
      </Modal>

      <LearnModal visible={learnOpen} template={template} onClose={() => setLearnOpen(false)} onPickColor={(c) => { setColor(c); setTool('fill'); setLearnOpen(false); }} />
      <Celebration achievements={unlocked} onDone={() => setUnlocked(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  big: { fontSize: 72 },
  msg: { ...typography.body, color: theme.text, textAlign: 'center', marginTop: 8 },
  headBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  canvasWrap: { alignItems: 'center', marginTop: 10 },
  canvasBorder: { borderRadius: 20, overflow: 'visible', borderWidth: 0, elevation: 4, shadowColor: theme.shadow, shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  sliderRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 10 },
  sliderLabel: { width: 58, fontWeight: '800', color: theme.text },
  preview: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#E4DCF7' },
  pct: { width: 40, textAlign: 'right', fontWeight: '800', color: theme.textSoft },
  hint: { ...typography.body, fontSize: 13, color: theme.textSoft, textAlign: 'center', marginTop: 14 },
  toast: { position: 'absolute', alignSelf: 'center', backgroundColor: theme.text, paddingHorizontal: 20, paddingVertical: 12, borderRadius: radius.pill },
  toastText: { color: '#fff', fontWeight: '800' },
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.55)', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 20 },
  modalTitle: { ...typography.title, color: theme.text, textAlign: 'center' },
  input: { marginTop: 14, borderWidth: 2, borderColor: '#D9CCF7', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 10, fontSize: 18, color: theme.text },
});
