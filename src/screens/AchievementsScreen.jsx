import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppHeader from '../components/AppHeader';
import { ACHIEVEMENTS } from '../data/achievements';
import { getStats, getUnlocked } from '../storage/drawingStorage';
import { theme, radius } from '../theme/colors';
import { typography } from '../theme/typography';

export default function AchievementsScreen({ navigation }) {
  const [stats, setStats] = useState({ free: 0, colored: 0 });
  const [have, setHave] = useState({});

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      Promise.all([getStats(), getUnlocked()]).then(([s, u]) => {
        if (alive) {
          setStats(s);
          setHave(u);
        }
      });
      return () => {
        alive = false;
      };
    }, [])
  );

  const stars = ACHIEVEMENTS.filter((a) => have[a.id]).length;
  return (
    <View style={styles.root}>
      <AppHeader title="Achievements" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <View style={styles.summary}>
          <Text style={styles.sumBig}>⭐ {stars} / {ACHIEVEMENTS.length}</Text>
          <Text style={styles.sumSub}>{stars === ACHIEVEMENTS.length ? 'You are a Master Artist! 👑' : 'Save more art to earn stars!'}</Text>
        </View>
        {ACHIEVEMENTS.map((a) => {
          const done = !!have[a.id];
          const val = Math.min(a.goal, a.value(stats));
          return (
            <View key={a.id} style={[styles.card, done && styles.cardDone]}>
              <Text style={[styles.icon, !done && { opacity: 0.35 }]}>{a.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{a.title}</Text>
                <Text style={styles.desc}>{a.desc}</Text>
                <View style={styles.bar}>
                  <View style={[styles.fill, { width: `${(val / a.goal) * 100}%`, backgroundColor: done ? theme.green : theme.purple }]} />
                </View>
                <Text style={styles.prog}>{val} / {a.goal}</Text>
              </View>
              <Text style={styles.star}>{done ? '⭐' : '☆'}</Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  summary: { backgroundColor: theme.orange, borderRadius: radius.lg, padding: 18, alignItems: 'center' },
  sumBig: { ...typography.logo, fontSize: 36, color: '#fff' },
  sumSub: { ...typography.subtitle, color: '#fff', marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: radius.lg, padding: 14, borderWidth: 3, borderColor: '#E4DCF7' },
  cardDone: { borderColor: theme.green, backgroundColor: '#F1FFF6' },
  icon: { fontSize: 40 },
  title: { ...typography.subtitle, color: theme.text, fontWeight: '800' },
  desc: { fontSize: 13, color: theme.textSoft, fontWeight: '600' },
  bar: { height: 10, borderRadius: 5, backgroundColor: '#E4DCF7', marginTop: 8, overflow: 'hidden' },
  fill: { height: '100%' },
  prog: { fontSize: 12, fontWeight: '700', color: theme.textSoft, marginTop: 3 },
  star: { fontSize: 32 },
});
