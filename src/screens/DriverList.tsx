import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

import type {
  DriverListProps,
} from '../types/driverList';
import getInitials from '../utils/getInitials';

const DriverList = ({
  drivers,
  onBack,
  onSelectDriver,
  onAddDriver,
}: DriverListProps) => {
  const [search, setSearch] = useState('');
  const filteredDrivers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return drivers;
    }

    return drivers.filter(
      driver =>
        driver.name.toLowerCase().includes(query) ||
        driver.licenseNumber.toLowerCase().includes(query),
    );
  }, [drivers, search]);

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
          <Text style={styles.title}>Drivers</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.searchBox}>
          <Icon name="search" size={20} color="#6f7d93" />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search drivers..."
            placeholderTextColor="#7b8495"
            accessibilityLabel="Search drivers"
            returnKeyType="search"
          />
        </View>

        <FlatList
          data={filteredDrivers}
          keyExtractor={driver => driver.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const initials = getInitials(item.name);

            return (
              <Pressable
                style={({ pressed }) => [
                  styles.driverRow,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => onSelectDriver(item)}
                accessibilityRole="button"
                accessibilityLabel={`View ${item.name}, ${item.status}`}>
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: item.avatarColor },
                  ]}>
                  <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <View style={styles.driverInfo}>
                  <Text style={styles.driverName}>{item.name}</Text>
                  <Text style={styles.license}>{item.licenseNumber}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'Active'
                      ? styles.activeBadge
                      : styles.inactiveBadge,
                  ]}>
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'Active'
                        ? styles.activeText
                        : styles.inactiveText,
                    ]}>
                    {item.status}
                  </Text>
                </View>
              </Pressable>
            );
          }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No drivers match your search.</Text>
          }
        />
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          onPress={onAddDriver}
          accessibilityRole="button"
          accessibilityLabel="Add driver">
          <Icon name="add" size={30} color="#ffffff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default DriverList;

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
  title: {
    color: '#1b2942',
    fontSize: 17,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 38,
  },
  searchBox: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    paddingHorizontal: 13,
    marginBottom: 14,
    backgroundColor: '#eef1f5',
  },
  searchInput: {
    flex: 1,
    height: 40,
    paddingVertical: 0,
    paddingLeft: 8,
    color: '#1b2942',
    fontSize: 13,
  },
  listContent: {
    paddingBottom: 18,
  },
  driverRow: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  rowPressed: {
    opacity: 0.75,
  },
  avatar: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  avatarText: {
    color: '#293750',
    fontSize: 12,
    fontWeight: '700',
  },
  driverInfo: {
    flex: 1,
    marginLeft: 10,
  },
  driverName: {
    color: '#1b2942',
    fontSize: 15,
    fontWeight: '700',
  },
  license: {
    marginTop: 4,
    color: '#6b778c',
    fontSize: 12,
        fontWeight: '400',

  },
  statusBadge: {
    minWidth: 56,
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
  },
  activeBadge: {
    backgroundColor: '#d9f4e8',
  },
  inactiveBadge: {
    backgroundColor: '#ffe1e1',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  activeText: {
    color: '#13885a',
  },
  inactiveText: {
    color: '#c83c42',
  },
  emptyText: {
    paddingTop: 32,
    color: '#6b778c',
    fontSize: 13,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
    backgroundColor: '#2878ed',
    elevation: 4,
  },
  addButtonPressed: {
    backgroundColor: '#1d63ca',
  },
});