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
import { ALERT_FILTERS } from '../constants/filters';
import type { AlertFilter, AlertsScreenProps } from '../types/alerts';

const AlertsScreen = ({ alerts, onBack }: AlertsScreenProps) => {
  const [filter, setFilter] = useState<AlertFilter>('All');
  const [searchVisible, setSearchVisible] = useState(false);
  const [search, setSearch] = useState('');
  const severityStyles = {
    High: {
      background: styles.highIconBackground,
    },
    Medium: {
      background: styles.mediumIconBackground,
    },
    Low: {
      background: styles.lowIconBackground,
    },
  };

  const filteredAlerts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return alerts.filter(alert => {
      const matchesFilter = filter === 'All' || alert.severity === filter;
      const matchesSearch =
        !query ||
        `${alert.title} ${alert.vehiclePlate}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [alerts, filter, search]);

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
          <Text style={styles.title}>Alerts</Text>
          <Pressable
            style={styles.headerButton}
            onPress={() => setSearchVisible(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={
              searchVisible ? 'Close search' : 'Search alerts'
            }>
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
            placeholder="Search alerts..."
            placeholderTextColor="#7b8495"
            accessibilityLabel="Search alerts"
            returnKeyType="search"
          />
        ) : null}

        <View style={styles.filterRow}>
          {ALERT_FILTERS.map(item => {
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
          data={filteredAlerts}
          keyExtractor={alert => alert.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const iconStyle = severityStyles[item.severity];
            return (
              <View style={styles.alertRow}>
                <View style={[styles.alertIcon, iconStyle.background]}>
                  <Icon
                    name={
                      item.severity === 'High'
                        ? 'warning'
                        : item.severity === 'Medium'
                          ? 'error-outline'
                          : 'info-outline'
                    }
                    size={20}
                    color={
                      item.severity === 'High'
                        ? '#d93640'
                        : item.severity === 'Medium'
                          ? '#f08c22'
                          : '#647087'
                    }
                  />
                </View>
                <View style={styles.alertInfo}>
                  <Text style={styles.alertTitle}>{item.title}</Text>
                  <Text style={styles.vehiclePlate}>{item.vehiclePlate}</Text>
                </View>
                <Text style={styles.alertTime}>{item.time}</Text>
              </View>
            );
          }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No alerts match your filters.</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default AlertsScreen;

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
    fontSize: 15,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 7,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    alignItems: 'center',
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
    paddingBottom: 18,
  },
  alertRow: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e1e5ec',
    backgroundColor: '#ffffff',
  },
  alertIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
  },
  highIconBackground: {
    backgroundColor: '#f9d9db',
  },
  mediumIconBackground: {
    backgroundColor: '#ffead2',
  },
  lowIconBackground: {
    backgroundColor: '#e5e9ef',
  },
  alertInfo: {
    flex: 1,
    marginLeft: 10,
  },
  alertTitle: {
    color: '#1b2942',
    fontSize: 15,
    fontWeight: '700',
  },
  vehiclePlate: {
    marginTop: 4,
    color: '#667389',
    fontSize: 14,
  },
  alertTime: {
    marginLeft: 8,
    color: '#667389',
    fontSize: 14,
  },
  emptyText: {
    paddingTop: 32,
    color: '#6b778c',
    fontSize: 13,
    textAlign: 'center',
  },
});
