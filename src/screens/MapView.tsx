import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import type { MapViewScreenProps } from '../types/mapView';

const MapViewScreen = ({ vehicles, onBack }: MapViewScreenProps) => {
  const [search, setSearch] = useState('');
  const visibleVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return vehicles;
    }

    return vehicles.filter(
      vehicle =>
        vehicle.plateNumber.toLowerCase().includes(query) ||
        vehicle.type.toLowerCase().includes(query),
    );
  }, [search, vehicles]);
  const trackedVehicle = visibleVehicles[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.headerButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to dashboard">
            <Icon name="arrow-back" size={23} color="#25344e" />
          </Pressable>
          <Text style={styles.title}>Live Tracking</Text>
          <View style={styles.headerButton} />
        </View>

        <View style={styles.searchBox}>
          <Icon name="search" size={20} color="#6f7d93" />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search vehicle..."
            placeholderTextColor="#7b8495"
            accessibilityLabel="Search vehicle"
          />
        </View>

        <View style={styles.map}>
          <View style={[styles.park, styles.parkTopLeft]} />
          <View style={[styles.park, styles.parkBottomRight]} />
          <View style={styles.waterway} />
          <View style={[styles.road, styles.roadOne]} />
          <View style={[styles.road, styles.roadTwo]} />
          <View style={[styles.road, styles.roadThree]} />
          <View style={[styles.road, styles.roadFour]} />
          <View style={[styles.road, styles.roadFive]} />
          <View style={[styles.minorRoad, styles.minorRoadOne]} />
          <View style={[styles.minorRoad, styles.minorRoadTwo]} />
          <View style={[styles.minorRoad, styles.minorRoadThree]} />
          <Text style={[styles.mapLabel, styles.mapLabelNorth]}>
            Kukatpally
          </Text>
          <Text style={[styles.mapLabel, styles.mapLabelCenter]}>
            Secunderabad
          </Text>
          <Text style={[styles.mapLabel, styles.mapLabelSouth]}>
            Hyderabad
          </Text>

          {trackedVehicle ? (
            <>
              <View style={styles.vehicleCallout}>
                <Text style={styles.calloutTitle}>
                  {trackedVehicle.plateNumber}
                </Text>
                <Text style={styles.calloutSubtitle}>
                  {trackedVehicle.status === 'Running'
                    ? 'Running · 60 km/h'
                    : trackedVehicle.status}
                </Text>
              </View>
              <View style={styles.vehicleMarker}>
                <Icon name="local-shipping" size={18} color="#ffffff" />
              </View>
            </>
          ) : (
            <Text style={styles.noVehicles}>No vehicles found</Text>
          )}

          <View style={styles.otherMarker}>
            <Icon name="place" size={28} color="#f28a23" />
          </View>
          <View style={styles.mapControls}>
            <View style={styles.mapControl}>
              <Icon name="my-location" size={20} color="#304867" />
            </View>
            <View style={styles.mapControl}>
              <Icon name="gps-fixed" size={20} color="#304867" />
            </View>
          </View>
          <View style={styles.layersControl}>
            <Icon name="layers" size={20} color="#304867" />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MapViewScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f8fb',
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  headerButton: {
    width: 36,
    height: 40,
    justifyContent: 'center',
  },
  title: {
    color: '#1b2942',
    fontSize: 16,
    fontWeight: '700',
  },
  searchBox: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    paddingHorizontal: 12,
    marginHorizontal: 18,
    marginBottom: 8,
    backgroundColor: '#ffffff',
  },
  searchInput: {
    flex: 1,
    height: 38,
    paddingVertical: 0,
    paddingLeft: 8,
    color: '#1b2942',
    fontSize: 13,
  },
  map: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#e9eee2',
  },
  park: {
    position: 'absolute',
    borderRadius: 28,
    backgroundColor: '#d8e8d0',
  },
  parkTopLeft: {
    top: '8%',
    left: '-8%',
    width: '42%',
    height: '22%',
  },
  parkBottomRight: {
    right: '-8%',
    bottom: '6%',
    width: '43%',
    height: '23%',
  },
  waterway: {
    position: 'absolute',
    top: '19%',
    left: '50%',
    width: 74,
    height: '49%',
    borderRadius: 40,
    backgroundColor: '#c4e3ec',
    transform: [{ rotate: '24deg' }],
  },
  road: {
    position: 'absolute',
    height: 10,
    borderWidth: 1,
    borderColor: '#e0d9c8',
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  roadOne: {
    top: '22%',
    left: '-8%',
    width: '120%',
    transform: [{ rotate: '-13deg' }],
  },
  roadTwo: {
    top: '47%',
    left: '-12%',
    width: '125%',
    transform: [{ rotate: '11deg' }],
  },
  roadThree: {
    top: '72%',
    left: '-10%',
    width: '120%',
    transform: [{ rotate: '-8deg' }],
  },
  roadFour: {
    top: '5%',
    left: '29%',
    width: '95%',
    transform: [{ rotate: '76deg' }],
  },
  roadFive: {
    top: '16%',
    left: '-28%',
    width: '94%',
    transform: [{ rotate: '64deg' }],
  },
  minorRoad: {
    position: 'absolute',
    height: 2,
    borderRadius: 1,
    backgroundColor: '#ffffff',
  },
  minorRoadOne: {
    top: '35%',
    left: '-5%',
    width: '110%',
    transform: [{ rotate: '-21deg' }],
  },
  minorRoadTwo: {
    top: '61%',
    left: '-3%',
    width: '110%',
    transform: [{ rotate: '18deg' }],
  },
  minorRoadThree: {
    top: '44%',
    left: '8%',
    width: '95%',
    transform: [{ rotate: '74deg' }],
  },
  mapLabel: {
    position: 'absolute',
    color: '#697865',
    fontSize: 10,
  },
  mapLabelNorth: {
    top: '16%',
    left: '12%',
  },
  mapLabelCenter: {
    top: '53%',
    left: '36%',
  },
  mapLabelSouth: {
    bottom: '12%',
    right: '16%',
  },
  vehicleCallout: {
    position: 'absolute',
    top: '30%',
    left: '39%',
    zIndex: 2,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    elevation: 3,
  },
  calloutTitle: {
    color: '#1b2942',
    fontSize: 11,
    fontWeight: '700',
  },
  calloutSubtitle: {
    marginTop: 3,
    color: '#13885a',
    fontSize: 10,
    fontWeight: '600',
  },
  vehicleMarker: {
    position: 'absolute',
    top: '47%',
    left: '48%',
    zIndex: 1,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
    borderRadius: 17,
    backgroundColor: '#2878ed',
    elevation: 3,
  },
  otherMarker: {
    position: 'absolute',
    bottom: '24%',
    left: '30%',
  },
  mapControls: {
    position: 'absolute',
    top: 16,
    right: 14,
    gap: 10,
  },
  mapControl: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  layersControl: {
    position: 'absolute',
    bottom: 20,
    left: 14,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  noVehicles: {
    position: 'absolute',
    top: '48%',
    alignSelf: 'center',
    color: '#536078',
    fontSize: 13,
  },
});