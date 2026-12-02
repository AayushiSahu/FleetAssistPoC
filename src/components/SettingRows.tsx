import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import type {
  SettingActionRowProps,
  SettingSwitchRowProps,
} from '../types/settings';

export const SettingSwitchRow = ({
  icon,
  label,
  value,
  darkMode,
  onValueChange,
}: SettingSwitchRowProps) => (
  <View
    style={[
      styles.settingRow,
      darkMode && styles.darkSettingRow,
      styles.rowDivider,
    ]}
  >
    <Icon
      name={icon}
      size={20}
      color={darkMode ? '#f1f5f9' : '#263650'}
      style={styles.settingIcon}
    />
    <Text style={[styles.settingLabel, darkMode && styles.darkText]}>
      {label}
    </Text>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: '#cbd3df', true: '#8bb6fb' }}
      thumbColor={value ? '#2878ed' : '#f4f5f7'}
      accessibilityLabel={label}
    />
  </View>
);

export const SettingActionRow = ({
  icon,
  label,
  value,
  darkMode,
  onPress,
}: SettingActionRowProps) => (
  <Pressable
    style={[
      styles.settingRow,
      darkMode && styles.darkSettingRow,
      styles.rowDivider,
    ]}
    onPress={onPress}
    accessibilityRole="button"
  >
    <Icon
      name={icon}
      size={20}
      color={darkMode ? '#f1f5f9' : '#263650'}
      style={styles.settingIcon}
    />
    <Text style={[styles.settingLabel, darkMode && styles.darkText]}>
      {label}
    </Text>
    {value ? (
      <Text style={[styles.settingValue, darkMode && styles.darkMutedText]}>
        {value}
      </Text>
    ) : null}
    <Icon
      name="chevron-right"
      size={21}
      color={darkMode ? '#b7c2d0' : '#8490a2'}
    />
  </Pressable>
);

const styles = StyleSheet.create({
  settingRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  darkSettingRow: {
    backgroundColor: '#1f2937',
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e9ef',
  },
  settingIcon: {
    width: 27,
  },
  settingLabel: {
    flex: 1,
    marginLeft: 8,
    color: '#293750',
    fontSize: 15,
    fontWeight: '500',
  },
  settingValue: {
    marginRight: 8,
    color: '#536078',
    fontSize: 14,
  },
  darkText: {
    color: '#f1f5f9',
  },
  darkMutedText: {
    color: '#b7c2d0',
  },
});
