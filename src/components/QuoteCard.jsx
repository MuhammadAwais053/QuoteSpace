import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { COLORS } from '../constants/colors';

const QuoteCard = ({ quote, isFav, onToggleFavorite }) => {
  const handleShare = async () => {
    await Share.share({
      message: `"${quote.text}"\n\n— ${quote.author}\n\nShared via QuoteSpace`,
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.bigQuote}>"</Text>
      <Text style={styles.quoteText}>{quote.text}</Text>
      <Text style={styles.authorText}>— {quote.author}</Text>

      <View style={styles.actionRow}>
        <TouchableOpacity
          onPress={onToggleFavorite}
          style={styles.actionButton}
          activeOpacity={0.7}
        >
          <Text style={[styles.actionIcon, isFav && styles.favActive]}>
            {isFav ? '♥' : '♡'}
          </Text>
          <Text style={styles.actionLabel}>{isFav ? 'Saved' : 'Save'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleShare}
          style={styles.actionButton}
          activeOpacity={0.7}
        >
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionLabel}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.whiteTransparent,
    borderRadius: 24,
    padding: 28,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    elevation: 8,
  },
  bigQuote: {
    fontSize: 72,
    color: COLORS.accent,
    lineHeight: 60,
    fontWeight: '900',
    marginBottom: 4,
    opacity: 0.8,
  },
  quoteText: {
    fontSize: 20,
    color: COLORS.white,
    lineHeight: 30,
    fontStyle: 'italic',
    letterSpacing: 0.3,
    marginBottom: 20,
  },
  authorText: {
    fontSize: 15,
    color: COLORS.accent,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 20,
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: {
    fontSize: 24,
    color: COLORS.heartInactive,
  },
  favActive: {
    color: COLORS.heartActive,
  },
  actionLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '500',
  },
});

export default QuoteCard;