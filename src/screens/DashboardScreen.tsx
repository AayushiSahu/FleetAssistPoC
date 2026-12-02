import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SummaryCard from '../components/SummaryCard';
import type { DashboardScreenProps } from '../types/dashboard';

const DashboardScreen = ({
  username,
  onOpenDrivers,
  onOpenVehicles,
  onOpenTrips,
  onOpenAlerts,
  onOpenMap,
  onOpenProfile,
}: DashboardScreenProps) => (
  <SafeAreaView style={styles.safeArea}>
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.adminAvatar}>
            <Text style={styles.adminAvatarText}>
              {(username.trim()[0] || 'A').toUpperCase()}
            </Text>
          </View>
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>Welcome back,</Text>
            <Text style={styles.username}>{username}</Text>
          </View>
          <Pressable
            style={styles.notificationButton}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Icon name="notifications-none" size={23} color="#263650" />
          </Pressable>
        </View>

        <View style={styles.statsGrid}>
          <SummaryCard
            label="Drivers"
            value="24"
            icon="people"
            tint="#d9f4e8"
            markerColor="#1caa71"
            onPress={onOpenDrivers}
          />
          <SummaryCard
            label="Vehicles"
            value="18"
            icon="local-shipping"
            tint="#e0ecff"
            markerColor="#2878ed"
            onPress={onOpenVehicles}
          />
          <SummaryCard
            label="Active Trips"
            value="12"
            icon="route"
            tint="#fff0d9"
            markerColor="#f08c22"
            onPress={onOpenTrips}
          />
          <SummaryCard
            label="Alerts"
            value="5"
            icon="warning"
            tint="#ffe3e3"
            markerColor="#e5484d"
            onPress={onOpenAlerts}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Alerts</Text>
          <Pressable onPress={onOpenAlerts} accessibilityRole="button">
            <Text style={styles.viewAll}>View All</Text>
          </Pressable>
        </View>

        <View style={styles.alertList}>
          <View style={styles.alertRow}>
            <View style={[styles.alertMarker, styles.alertRed]}>
              <Icon name="speed" size={18} color="#e5484d" />
            </View>
            <View style={styles.alertDescription}>
              <Text style={styles.alertTitle}>Overspeed detected</Text>
              <Text style={styles.alertMeta}>TS09AB1234</Text>
            </View>
            <Text style={styles.alertTime}>10:30 AM</Text>
          </View>
          <View style={styles.alertRow}>
            <View style={[styles.alertMarker, styles.alertOrange]}>
              <Icon name="location-off" size={18} color="#f08c22" />
            </View>
            <View style={styles.alertDescription}>
              <Text style={styles.alertTitle}>Geofence Exit</Text>
              <Text style={styles.alertMeta}>TS08XY9876</Text>
            </View>
            <Text style={styles.alertTime}>09:45 AM</Text>
          </View>
          <View style={styles.alertRow}>
            <View style={[styles.alertMarker, styles.alertYellow]}>
              <Icon name="local-gas-station" size={18} color="#d19a00" />
            </View>
            <View style={styles.alertDescription}>
              <Text style={styles.alertTitle}>Low Fuel</Text>
              <Text style={styles.alertMeta}>TS09EP1122</Text>
            </View>
            <Text style={styles.alertTime}>08:20 AM</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.activeTab}>
          <Icon name="home" size={21} color="#1768d6" />
          <Text style={styles.activeTabText}>Home</Text>
        </View>
        <Pressable
          style={styles.tab}
          onPress={onOpenDrivers}
          accessibilityRole="button"
        >
          <Icon name="people-outline" size={21} color="#768196" />
          <Text style={styles.tabText}>Drivers</Text>
        </Pressable>
        <Pressable
          style={styles.tab}
          onPress={onOpenTrips}
          accessibilityRole="button">
          <Icon name="route" size={21} color="#768196" />
          <Text style={styles.tabText}>Trips</Text>
        </Pressable>
        <Pressable
          style={styles.tab}
          onPress={onOpenMap}
          accessibilityRole="button">
          <Icon name="map" size={21} color="#768196" />
          <Text style={styles.tabText}>Map</Text>
        </Pressable>
        <Pressable
          style={styles.tab}
          onPress={onOpenProfile}
          accessibilityRole="button">
          <Icon name="person-outline" size={21} color="#768196" />
          <Text style={styles.tabText}>Profile</Text>
        </Pressable>
      </View>
    </View>
  </SafeAreaView>
);

export default DashboardScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  screen: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  adminAvatar: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: '#d9e8fc',
  },
  adminAvatarText: {
    color: '#1d5eaa',
    fontSize: 17,
    fontWeight: '700',
  },
  greeting: {
    flex: 1,
    marginLeft: 10,
  },
  greetingText: {
    color: '#525a67',
    fontSize: 16,
  },
  username: {
    color: '#1b2942',
    fontSize: 16,
    fontWeight: 'bold',
  },
  notificationButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 23,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#1b2942',
    fontSize: 16,
    fontWeight: '700',
  },
  viewAll: {
    color: '#1768d6',
    fontSize: 12,
    fontWeight: '600',
  },
  alertList: {
    gap: 8,
  },
  alertRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 11,
    backgroundColor: '#ffffff',
  },
  alertMarker: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  alertRed: {
    backgroundColor: '#ffe6e6',
  },
  alertOrange: {
    backgroundColor: '#fff0d9',
  },
  alertYellow: {
    backgroundColor: '#fff5d8',
  },
  alertDescription: {
    flex: 1,
    marginLeft: 10,
  },
  alertTitle: {
    color: '#1b2942',
    fontSize: 15,
    fontWeight: '600',
  },
  alertMeta: {
    marginTop: 3,
    color: '#778196',
    fontSize: 12,
  },
  alertTime: {
    color: '#778196',
    fontSize: 12,
  },
  bottomBar: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e1e5ec',
    backgroundColor: '#ffffff',
  },
  tab: {
    minWidth: 48,
    alignItems: 'center',
  },
  activeTab: {
    minWidth: 48,
    alignItems: 'center',
  },
  tabText: {
    marginTop: 3,
    color: '#768196',
    fontSize: 12,
    
  },
  activeTabText: {
    marginTop: 3,
    color: '#1768d6',
    fontSize: 9,
  },
});
