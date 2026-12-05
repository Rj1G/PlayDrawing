import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppHeader from './AppHeader';
import { theme } from '../theme/colors';
import { typography } from '../theme/typography';

// Sirf Phase 1 ke liye: ye screens agle phases me asli feature se replace hongi.
export default function ComingSoon({ navigation, title, icon, phase }) {
  return (
    <View style={styles.root}>
      <AppHeader title={title} onBack={() => navigation.goBack()} />
      <View style={styles.center}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>Ye screen {phase} me banegi.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 80, marginBottom: 12 },
  title: { ...typography.title, color: theme.text },
  body: { ...typography.body, color: theme.textSoft, marginTop: 8, textAlign: 'center' },
});
