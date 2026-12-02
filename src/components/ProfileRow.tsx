import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import type { ProfileRowProps } from '../types/profile';

const ProfileRow = ({ icon, label, value, onPress }: ProfileRowProps) => (
  <Pressable
    style={styles.profileRow}
    onPress={onPress}
    accessibilityRole="button"
  >
    <Icon name={icon} size={19} color="#263650" style={styles.rowIcon} />
    <Text style={styles.rowLabel}>{label}</Text>
    {value ? <Text style={styles.rowValue}>{value}</Text> : null}
    <Icon name="chevron-right" size={21} color="#8490a2" />
  </Pressable>
);

export default ProfileRow;

const styles = StyleSheet.create({
  profileRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e9ef',
  },
  rowIcon: {
    width: 25,
    color: '#263650',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '700',
  },
  rowLabel: {
    flex: 1,
    marginLeft: 8,
    color: '#293750',
    fontSize: 14,
    fontWeight: '600',
  },
  rowValue: {
    marginRight: 8,
    color: '#536078',
    fontSize: 13,
    fontWeight: '500',
  },
});
