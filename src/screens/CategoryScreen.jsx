import React from 'react';
import { View, FlatList, useWindowDimensions, StyleSheet } from 'react-native';
import AppHeader from '../components/AppHeader';
import PictureCard from '../components/PictureCard';
import TemplateThumb from '../components/TemplateThumb';
import { categories } from '../data/categories';
import { templatesByCategory } from '../data/templates';
import { theme } from '../theme/colors';

export default function CategoryScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const cardW = (width - 16 * 3) / 2;
  return (
    <View style={styles.root}>
      <AppHeader title="Coloring Books" onBack={() => navigation.goBack()} />
      <FlatList
        data={categories}
        keyExtractor={(c) => c.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 16 }}
        contentContainerStyle={{ padding: 16, gap: 16 }}
        renderItem={({ item }) => {
          const list = templatesByCategory(item.id);
          return (
            <PictureCard
              width={cardW}
              title={item.name}
              subtitle={`${list.length} pictures${item.learn ? ' • Learn' : ''}`}
              bg={item.bg}
              accent={item.color}
              badge={item.emoji}
              onPress={() => navigation.navigate('Template', { categoryId: item.id })}
            >
              <TemplateThumb template={list[0]} size={cardW - 22} colored={!item.learn} guide={!!item.learn} />
            </PictureCard>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: theme.background } });
