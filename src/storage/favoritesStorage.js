import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@QuoteSpace:favorites';

export const getFavorites = async () => {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
};

export const addFavorite = async (quote) => {
  const existing = await getFavorites();
  if (existing.some(q => q.text === quote.text)) return existing;
  const updated = [quote, ...existing];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};

export const removeFavorite = async (quoteText) => {
  const existing = await getFavorites();
  const updated = existing.filter(q => q.text !== quoteText);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};

export const isFavorite = async (quoteText) => {
  const existing = await getFavorites();
  return existing.some(q => q.text === quoteText);
};