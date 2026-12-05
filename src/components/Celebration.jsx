import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, Animated, Easing, Dimensions, StyleSheet } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';
import { playSuccess } from '../utils/sound';

const { width: W, height: H } = Dimensions.get('window');
const STARS = Array.from({ length: 16 }, (_, i) => ({ x: (i * 53) % (W - 30), delay: (i % 8) * 140, emoji: ['⭐', '🌟', '✨', '🎉'][i % 4] }));

function FallingStar({ x, delay, emoji }) {
  const y = useRef(new Animated.Value(-40)).current;
  useEffect(() => {
    const a = Animated.loop(
      Animated.timing(y, { toValue: H, duration: 2600, delay, easing: Easing.linear, useNativeDriver: true })
    );
    a.start();
    return () => a.stop();
  }, [y, delay]);
  return <Animated.Text style={{ position: 'absolute', left: x, fontSize: 26, transform: [{ translateY: y }] }}>{emoji}</Animated.Text>;
}

export default function Celebration({ achievements, onDone }) {
  const scale = useRef(new Animated.Value(0.3)).current;
  const visible = !!(achievements && achievements.length);
  useEffect(() => {
    if (!visible) return;
    playSuccess();
    scale.setValue(0.3);
    Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
  }, [visible, scale]);
  if (!visible) return null;
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onDone}>
      <View style={styles.overlay}>
        {STARS.map((s, i) => (
          <FallingStar key={i} {...s} />
        ))}
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Text style={styles.big}>🏆</Text>
          <Text style={styles.title}>Yay! New achievement!</Text>
          {achievements.map((a) => (
            <Text key={a.id} style={styles.item}>{a.icon}  {a.title}  ⭐</Text>
          ))}
          <PrimaryButton title="Awesome!" color={theme.orange} onPress={onDone} style={{ alignSelf: 'stretch', marginTop: 16 }} />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(30,20,60,0.6)', justifyContent: 'center', padding: 28 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 24, alignItems: 'center' },
  big: { fontSize: 72 },
  title: { ...typography.title, color: theme.text, textAlign: 'center' },
  item: { ...typography.subtitle, color: theme.purpleDark, marginTop: 10, textAlign: 'center' },
});
