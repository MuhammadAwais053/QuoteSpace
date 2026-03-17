import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import QuoteCard from '../components/QuoteCard';
import { fetchRandomQuote } from '../services/quoteService';
import { addFavorite, removeFavorite, isFavorite } from '../storage/favoritesStorage';
import { GRADIENTS, COLORS } from '../constants/colors';

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fav, setFav] = useState(false);
  const [gradientIndex, setGradientIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(1));

  const loadQuote = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);

    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(async () => {
      const newQuote = await fetchRandomQuote();
      const favStatus = await isFavorite(newQuote.text);

      setQuote(newQuote);
      setFav(favStatus);
      setGradientIndex(Math.floor(Math.random() * GRADIENTS.length));
      setLoading(false);
      setRefreshing(false);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    });
  }, [fadeAnim]);

  useEffect(() => {
    loadQuote();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (quote) {
        isFavorite(quote.text).then(setFav);
      }
    }, [quote])
  );

  const handleToggleFavorite = async () => {
    if (!quote) return;
    if (fav) {
      await removeFavorite(quote.text);
      setFav(false);
    } else {
      await addFavorite(quote);
      setFav(true);
    }
  };

  return (
    <LinearGradient
      colors={GRADIENTS[gradientIndex]}
      style={[styles.gradient, { paddingTop: insets.top + 20 }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Text style={styles.appName}>QuoteSpace</Text>
        <Text style={styles.tagline}>Your daily dose of wisdom ✨</Text>
      </View>

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.white} />
        ) : (
          <Animated.View style={[styles.animatedWrapper, { opacity: fadeAnim }]}>
            <QuoteCard
              quote={quote}
              isFav={fav}
              onToggleFavorite={handleToggleFavorite}
            />
          </Animated.View>
        )}
      </View>

      <TouchableOpacity
        style={[styles.newQuoteBtn, { marginBottom: insets.bottom + 10 }]}
        onPress={() => loadQuote(true)}
        disabled={refreshing || loading}
        activeOpacity={0.8}
      >
        {refreshing ? (
          <ActivityIndicator size="small" color={COLORS.tabBarBg} />
        ) : (
          <Text style={styles.newQuoteBtnText}>✦  New Quote</Text>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    gap: 6,
  },
  appName: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  animatedWrapper: {
    width: '100%',
  },
  newQuoteBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 50,
    elevation: 6,
    minWidth: 160,
    alignItems: 'center',
  },
  newQuoteBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.tabBarBg,
    letterSpacing: 0.5,
  },
});

export default HomeScreen;