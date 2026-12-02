import React from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SettingActionRow, SettingSwitchRow } from '../components/SettingRows';
import type { SettingsScreenProps } from '../types/settings';

const SettingsScreen = ({
  darkMode,
  notifications,
  locationServices,
  language,
  onBack,
  onToggleDarkMode,
  onToggleNotifications,
  onToggleLocationServices,
  onChangeLanguage,
}: SettingsScreenProps) => {
  const chooseLanguage = () => {
    Alert.alert('Language', 'Choose your language', [
      { text: 'English', onPress: () => onChangeLanguage('English') },
      { text: 'Hindi', onPress: () => onChangeLanguage('Hindi') },
      { text: 'Telugu', onPress: () => onChangeLanguage('Telugu') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const clearCache = () => {
    Alert.alert('Clear Cache', 'Temporary app cache has been cleared (demo).');
  };

  const showAbout = () => {
    Alert.alert('About App', 'Fleet Assist\nVersion 1.0.0');
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        darkMode && styles.darkBackground,
      ]}>
      <View
        style={[
          styles.container,
          darkMode && styles.darkBackground,
        ]}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to profile">
            <Icon
              name="arrow-back"
              size={23}
              color={darkMode ? '#f1f5f9' : '#25344e'}
            />
          </Pressable>
          <Text style={[styles.headerTitle, darkMode && styles.darkText]}>
            Settings
          </Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={[styles.settingsCard, darkMode && styles.darkCard]}>
          <SettingSwitchRow
            icon="brightness-6"
            label="Dark Mode"
            value={darkMode}
            darkMode={darkMode}
            onValueChange={onToggleDarkMode}
          />
          <SettingSwitchRow
            icon="notifications-none"
            label="Notifications"
            value={notifications}
            darkMode={darkMode}
            onValueChange={onToggleNotifications}
          />
          <SettingSwitchRow
            icon="location-on"
            label="Location Services"
            value={locationServices}
            darkMode={darkMode}
            onValueChange={onToggleLocationServices}
          />
          <SettingActionRow
            icon="language"
            label="Language"
            value={language}
            darkMode={darkMode}
            onPress={chooseLanguage}
          />
          <SettingActionRow
            icon="delete-outline"
            label="Clear Cache"
            darkMode={darkMode}
            onPress={clearCache}
          />
          <SettingActionRow
            icon="info-outline"
            label="About App"
            darkMode={darkMode}
            onPress={showAbout}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  darkBackground: {
    backgroundColor: '#111827',
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    backgroundColor: '#f7f8fb',
  },
  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 38,
    height: 42,
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#1b2942',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 38,
  },
  settingsCard: {
    overflow: 'hidden',
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
  },
  darkCard: {
    backgroundColor: '#1f2937',
  },
  darkText: {
    color: '#f1f5f9',
  },
});
