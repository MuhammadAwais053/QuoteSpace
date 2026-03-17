import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import { getFavorites, removeFavorite } from '../storage/favoritesStorage';
import { COLORS } from '../constants/colors';

const FavoritesScreen = () => {
  const insets = useSafeAreaInsets();
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getFavorites().then(setFavorites);
    }, [])
  );

  const handleRemove = (quoteText) => {
    Alert.alert('Remove Quote', 'Remove this quote from your favorites?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          const updated = await removeFavorite(quoteText);
          setFavorites(updated);
        },
      },
    ]);
  };

  const handleShare = async (quote) => {
    await Share.share({
      message: `"${quote.text}"\n\n— ${quote.author}\n\nShared via QuoteSpace`,
    });
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.indexBadge}>#{index + 1}</Text>
        <View style={styles.cardActions}>
          <TouchableOpacity onPress={() => handleShare(item)} style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>↗</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleRemove(item.text)} style={styles.iconBtn}>
            <Text style={[styles.iconBtnText, styles.removeIcon]}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.quoteText}>"{item.text}"</Text>
      <Text style={styles.authorText}>— {item.author}</Text>
    </View>
  );

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={[styles.gradient, { paddingTop: insets.top + 20 }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Text style={styles.screenTitle}>My Favorites</Text>
        <Text style={styles.countBadge}>
          {favorites.length} {favorites.length === 1 ? 'Quote' : 'Quotes'} saved
        </Text>
      </View>

      {favorites.length === 0 ? (
        <EmptyState
          icon="♡"
          title="No favorites yet"
          subtitle="Tap the heart icon on any quote to save it here"
        />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id || item.text}
          renderItem={renderItem}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 4,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  countBadge: {
    fontSize: 13,
    color: COLORS.accent,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 20,
    gap: 14,
  },
  card: {
    backgroundColor: COLORS.whiteTransparent2,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  indexBadge: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: '700',
    backgroundColor: 'rgba(255,215,0,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  removeIcon: {
    color: COLORS.heartActive,
  },
  quoteText: {
    fontSize: 15,
    color: COLORS.white,
    lineHeight: 22,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  authorText: {
    fontSize: 13,
    color: COLORS.accent,
    fontWeight: '600',
  },
});

export default FavoritesScreen;