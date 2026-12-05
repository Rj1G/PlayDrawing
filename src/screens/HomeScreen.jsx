import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import ArtistMascot from '../components/ArtistMascot';
import TemplateThumb from '../components/TemplateThumb';
import { templates, getTemplate } from '../data/templates';
import { theme } from '../theme/colors';
import { typography } from '../theme/typography';

const PREVIEWS = ['cat', 'rocket', 'butterfly', 'fish'];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const bounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: -10, duration: 700, useNativeDriver: true }),
        Animated.timing(bounce, { toValue: 0, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [bounce]);

  const startRandom = () => {
    const t = templates[Math.floor(Math.random() * templates.length)];
    navigation.navigate('Drawing', { templateId: t.id });
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }]}
    >
      <Animated.View style={{ transform: [{ translateY: bounce }] }}>
        <ArtistMascot size={170} />
      </Animated.View>
      <Text style={styles.logo}>
        <Text style={{ color: theme.purple }}>G</Text>
        <Text style={{ color: theme.pink }}>i</Text>
        <Text style={{ color: theme.blue }}>n</Text>
        <Text style={{ color: theme.green }}>n</Text>
        <Text style={{ color: theme.orange }}>i</Text>
      </Text>
      <Text style={styles.tagline}>Draw • Color • Create!</Text>
      <Text style={styles.welcome}>Hello, little artist! What shall we make today? 🌈</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ alignSelf: 'stretch', marginBottom: 20 }} contentContainerStyle={{ gap: 12, paddingHorizontal: 2 }}>
        {PREVIEWS.map((id, i) => {
          const t = getTemplate(id);
          return (
            <Pressable key={id} onPress={() => navigation.navigate('Drawing', { templateId: id })} style={styles.preview}>
              <TemplateThumb template={t} size={96} colored seed={i * 2} />
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.buttons}>
        <PrimaryButton title="Start Drawing" icon="🖌️" color={theme.purple} onPress={startRandom} />
        <PrimaryButton title="Free Draw" icon="✏️" color={theme.pink} onPress={() => navigation.navigate('FreeDraw')} />
        <PrimaryButton title="Coloring Books" icon="📚" color={theme.blue} onPress={() => navigation.navigate('Category')} />
        <PrimaryButton title="My Gallery" icon="🖼️" color={theme.green} onPress={() => navigation.navigate('Gallery')} />
        <PrimaryButton title="Achievements" icon="🏆" color={theme.orange} onPress={() => navigation.navigate('Achievements')} />
        <PrimaryButton title="Settings" icon="⚙️" color={theme.textSoft} onPress={() => navigation.navigate('Settings')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.background },
  content: { paddingHorizontal: 22, alignItems: 'center' },
  logo: { ...typography.logo },
  tagline: { ...typography.subtitle, color: theme.textSoft, marginTop: 2 },
  welcome: { ...typography.body, color: theme.text, marginTop: 12, marginBottom: 16, textAlign: 'center' },
  preview: { borderRadius: 20, overflow: 'hidden', borderWidth: 3, borderColor: '#D9CCF7', backgroundColor: '#fff' },
  buttons: { width: '100%', gap: 14 },
});
