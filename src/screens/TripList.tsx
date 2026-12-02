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
import { TRIP_FILTERS } from '../constants/filters';
import type { TripStatus } from '../data/trips';
import type { TripFilter, TripListProps } from '../types/tripList';

const TripList = ({ trips, onBack, onCreateTrip }: TripListProps) => {
  const [filter, setFilter] = useState<TripFilter>('All');
  const [searchVisible, setSearchVisible] = useState(false);
  const [search, setSearch] = useState('');

  const filteredTrips = useMemo(() => {
    const query = search.trim().toLowerCase();
    return trips.filter(trip => {
      const matchesFilter = filter === 'All' || trip.status === filter;
      const matchesSearch =
        !query ||
        `${trip.source} ${trip.destination} ${trip.date}`
          .toLowerCase()
          .includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, search, trips]);

  const getStatusStyle = (status: TripStatus) => {
    switch (status) {
      case 'Ongoing':
        return styles.ongoingBadge;
      case 'Completed':
        return styles.completedBadge;
      case 'Cancelled':
        return styles.cancelledBadge;
    }
  };

  const getStatusTextStyle = (status: TripStatus) => {
    switch (status) {
      case 'Ongoing':
        return styles.ongoingText;
      case 'Completed':
        return styles.completedText;
      case 'Cancelled':
        return styles.cancelledText;
    }
  };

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
          <Text style={styles.title}>Trips</Text>
          <Pressable
            style={styles.headerButton}
            onPress={() => setSearchVisible(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={searchVisible ? 'Close search' : 'Search trips'}>
            <Icon
              name={searchVisible ? 'close' : 'search'}
              size={22}
              color="#25344e"
              style={styles.searchIcon}
            />
          </Pressable>
        </View>

        {searchVisible ? (
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Search trips..."
            placeholderTextColor="#7b8495"
            accessibilityLabel="Search trips"
            returnKeyType="search"
          />
        ) : null}

        <View style={styles.filterRow}>
          {TRIP_FILTERS.map(item => {
            const selected = filter === item;
            return (
              <Pressable
                key={item}
                style={[
                  styles.filterButton,
                  selected && styles.selectedFilter,
                ]}
                onPress={() => setFilter(item)}
                accessibilityRole="button"
                accessibilityState={{ selected }}>
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.selectedFilterText,
                  ]}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <FlatList
          data={filteredTrips}
          keyExtractor={trip => trip.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.tripCard}>
              <View style={styles.tripHeading}>
                <View style={styles.route}>
                  <Text style={styles.routeLocation}>{item.source}</Text>
                  <Icon name="arrow-forward" size={17} color="#536078" />
                  <Text style={styles.routeLocation}>{item.destination}</Text>
                </View>
                <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
                  <Text
                    style={[
                      styles.statusText,
                      getStatusTextStyle(item.status),
                    ]}>
                    {item.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No trips match your filters.</Text>
          }
        />

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          onPress={onCreateTrip}
          accessibilityRole="button"
          accessibilityLabel="Create trip">
          <Icon name="add" size={30} color="#ffffff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default TripList;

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
  headerButton: {
    width: 40,
    height: 42,
    justifyContent: 'center',
  },
  searchIcon: {
    alignSelf: 'flex-end',
  },
  title: {
    color: '#1b2942',
    fontSize: 20,
    fontWeight: '700',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#e1e5ec',
    borderRadius: 9,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#ffffff',
    color: '#1b2942',
    fontSize: 13,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 7,
    marginBottom: 14,
  },
  filterButton: {
    minWidth: 62,
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#eef1f5',
  },
  selectedFilter: {
    backgroundColor: '#2878ed',
  },
  filterText: {
    color: '#536078',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedFilterText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 82,
  },
  tripCard: {
    minHeight: 72,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  tripHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  route: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  routeLocation: {
    flexShrink: 1,
    marginHorizontal: 2,
    color: '#1b2942',
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    marginTop: 5,
    color: '#667389',
    fontSize: 13,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 9,

  },
  ongoingBadge: {
    backgroundColor: '#e0edff',
  },
  completedBadge: {
    backgroundColor: '#d9f4e8',
  },
  cancelledBadge: {
    backgroundColor: '#ffe1e1',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '800',
  },
  ongoingText: {
    color: '#1768d6',
  },
  completedText: {
    color: '#13885a',
  },
  cancelledText: {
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