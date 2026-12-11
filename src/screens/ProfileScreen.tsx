import React from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ProfileRow from '../components/ProfileRow';
import type { ProfileScreenProps } from '../types/profile';
import getInitials from '../utils/getInitials';

const ProfileScreen = ({
  username,
  email,
  darkMode,
  notificationsEnabled,
  language,
  onBack,
  onOpenSettings,
  onSignOut,
}: ProfileScreenProps) => {
  const initials = getInitials(username);

  const showDemoMessage = (title: string) => {
    Alert.alert(title, `${title} is shown as a demo action.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to dashboard">
            <Icon name="arrow-back" size={23} color="#25344e" />
          </Pressable>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.profileHeader}>
            <Image
                  source={require('../assets/images/user_image.png')}
                  style={styles.avatarImage}
                />
            <Text style={styles.name}>{username || 'Admin User'}</Text>
            <Text style={styles.email}>{email}</Text>
          </View>

          <View style={styles.menuCard}>
            <ProfileRow
              icon="edit"
              label="Edit Profile"
              onPress={() => showDemoMessage('Edit Profile')}
            />
            <ProfileRow
              icon="lock-outline"
              label="Change Password"
              onPress={() => showDemoMessage('Change Password')}
            />
            <ProfileRow
              icon="add-a-photo"
              label="Upload Photo"
              onPress={() => showDemoMessage('Upload Photo')}
            />
            <ProfileRow
              icon="language"
              label="Language"
              value={language}
              onPress={() => showDemoMessage('Language')}
            />
            <ProfileRow
              icon="notifications-none"
              label="Notifications"
              value={notificationsEnabled ? 'On' : 'Off'}
              onPress={onOpenSettings}
            />
            <ProfileRow
              icon="brightness-6"
              label="Dark Mode"
              value={darkMode ? 'On' : 'Off'}
              onPress={onOpenSettings}
            />
            <ProfileRow
              icon="settings"
              label="Settings"
              onPress={onOpenSettings}
            />
            <ProfileRow
              icon="logout"
              label="Sign Out"
              onPress={onSignOut}
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f8fb',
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
  scrollContent: {
    paddingBottom: 20,
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 20,
  },
   avatarImage: {
    width: 82,
    height: 82,
    borderRadius: 50,
    borderWidth: 0.4,
    borderColor: '#c9cccf',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 41,
    marginBottom: 9,
    backgroundColor: '#d9e8fc',
  },
  avatarText: {
    color: '#1d5eaa',
    fontSize: 22,
    fontWeight: '700',
  },
  name: {
    color: '#1b2942',
    fontSize: 20,
    fontWeight: '700',
  },
  email: {
    marginTop: 3,
    color: '#68748a',
    fontSize: 14,
  },
  menuCard: {
    overflow: 'hidden',
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
  },
});
