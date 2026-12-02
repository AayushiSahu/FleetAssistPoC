import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../theme/colors';
import type { SummaryCardProps } from '../types/dashboard';

const SummaryCard = ({
  label,
  value,
  icon,
  tint,
  markerColor,
  onPress,
}: SummaryCardProps) => {
  const contents = (
    <>
      <View style={[styles.statMarker, { backgroundColor: tint }]}>
        <Icon name={icon} size={20} color={markerColor} />
      </View>
      <View style={styles.statText}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
      </View>
    </>
  );

  if (!onPress) {
    return <View style={styles.statCard}>{contents}</View>;
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.statCard,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${value}`}
    >
      {contents}
    </Pressable>
  );
};

export default SummaryCard;

const styles = StyleSheet.create({
  statCard: {
    width: '48.5%',
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  cardPressed: {
    opacity: 0.75,
  },
  statMarker: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  statText: {
    marginLeft: 9,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  statValue: {
    marginTop: 2,
    color: '#1c2941',
    fontSize: 18,
    fontWeight: '700',
  },
});
