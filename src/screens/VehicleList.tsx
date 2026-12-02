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
import type { VehicleListProps } from '../types/vehicleList';

const VehicleList = ({
  vehicles,
  onBack,
  onSelectVehicle,
  onAddVehicle,
}: VehicleListProps) => {
  const [search, setSearch] = useState('');
  const filteredVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return vehicles;
    }

    return vehicles.filter(
      vehicle =>
        vehicle.plateNumber.toLowerCase().includes(query) ||
        vehicle.type.toLowerCase().includes(query) ||
        vehicle.status.toLowerCase().includes(query),
    );
  }, [search, vehicles]);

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
          <Text style={styles.title}>Vehicles</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.searchBox}>
          <Icon name="search" size={20} color="#6f7d93" />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search vehicles..."
            placeholderTextColor="#7b8495"
            accessibilityLabel="Search vehicles"
            returnKeyType="search"
          />
        </View>

        <FlatList
          data={filteredVehicles}
          keyExtractor={vehicle => vehicle.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.vehicleCard,
                pressed && styles.cardPressed,
              ]}
              onPress={() => onSelectVehicle(item)}
              accessibilityRole="button"
              accessibilityLabel={`View ${item.plateNumber}, ${item.status}`}>
              <View style={styles.vehicleSymbolContainer}>
                <Icon name="local-shipping" size={25} color="#304867" accessible={false} />
              </View>
              <View style={styles.vehicleInfo}>
                <Text style={styles.plateNumber}>{item.plateNumber}</Text>
                <View style={styles.vehicleSubline}>
                  <Text style={styles.vehicleType}>{item.type}</Text>
                  <Text style={styles.sublineDivider}>|</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      item.status === 'Running'
                        ? styles.runningBadge
                        : item.status === 'Parked'
                          ? styles.parkedBadge
                          : styles.maintenanceBadge,
                    ]}>
                    <Text
                      style={[
                        styles.statusText,
                        item.status === 'Running'
                          ? styles.runningText
                          : item.status === 'Parked'
                            ? styles.parkedText
                            : styles.maintenanceText,
                      ]}>
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
              <Icon name="chevron-right" size={23} color="#8490a2" style={styles.nextIcon} />
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No vehicles match your search.
            </Text>
          }
        />
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          onPress={onAddVehicle}
          accessibilityRole="button"
          accessibilityLabel="Add vehicle">
          <Icon name="add" size={30} color="#ffffff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default VehicleList;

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
    fontSize: 20,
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
    paddingBottom: 22,
  },
  vehicleCard: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  cardPressed: {
    opacity: 0.75,
  },
  vehicleSymbolContainer: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#f0f3f8',
  },
  vehicleInfo: {
    flex: 1,
    marginLeft: 10,
  },
  plateNumber: {
    color: '#1b2942',
    fontSize: 16,
    fontWeight: 'bold',
  },
  vehicleSubline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  vehicleType: {
    color: '#536078',
    fontSize: 14,
  },
  sublineDivider: {
    marginHorizontal: 7,
    color: '#9aa3b1',
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  runningBadge: {
    backgroundColor: '#d9f4e8',
  },
  parkedBadge: {
    backgroundColor: '#e8edf4',
  },
  maintenanceBadge: {
    backgroundColor: '#fff0d9',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  runningText: {
    color: '#13885a',
  },
  parkedText: {
    color: '#536078',
  },
  maintenanceText: {
    color: '#c56b16',
  },
  nextIcon: {
    marginLeft: 8,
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