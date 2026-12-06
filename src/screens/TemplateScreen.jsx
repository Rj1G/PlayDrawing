import React from 'react';
import { View, FlatList, useWindowDimensions, StyleSheet } from 'react-native';
import AppHeader from '../components/AppHeader';
import PictureCard from '../components/PictureCard';
import TemplateThumb from '../components/TemplateThumb';
import { getCategory } from '../data/categories';
import { templatesByCategory } from '../data/templates';
import { theme } from '../theme/colors';

export default function TemplateScreen({ navigation, route }) {
  const { categoryId } = route.params || {};
  const cat = getCategory(categoryId);
  const list = templatesByCategory(categoryId);
  const { width } = useWindowDimensions();
  const cardW = (width - 16 * 3) / 2;
  return (
    <View style={styles.root}>
      <AppHeader title={cat ? cat.name : 'Pictures'} onBack={() => navigation.goBack()} />
      <FlatList
        data={list}
        keyExtractor={(t) => t.id}
        numColumns={2}
        initialNumToRender={6}
        columnWrapperStyle={{ gap: 16 }}
        contentContainerStyle={{ padding: 16, gap: 16 }}
        renderItem={({ item }) => (
          <PictureCard
            width={cardW}
            title={item.name}
            subtitle={item.hi}
            bg="#fff"
            accent={cat ? cat.color : theme.purple}
            onPress={() => navigation.navigate('Drawing', { templateId: item.id })}
          >
            <TemplateThumb template={item} size={cardW - 22} />
          </PictureCard>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: theme.background } });
