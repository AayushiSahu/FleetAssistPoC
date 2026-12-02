import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ValidationError } from 'yup';
import DropdownField from '../components/DropdownField';
import type { Trip } from '../data/trips';
import type { CreateTripScreenProps } from '../types/createTrip';
import { tripSchema } from '../validation/tripSchema';

const CreateTripScreen = ({
  drivers,
  vehicles,
  onBack,
  onCreateTrip,
}: CreateTripScreenProps) => {
  const [driverId, setDriverId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const selectedDriver = drivers.find(driver => driver.id === driverId);
  const selectedVehicle = vehicles.find(vehicle => vehicle.id === vehicleId);

  const handleCreateTrip = async () => {
    try {
      const validatedDetails = await tripSchema.validate(
        { driverId, vehicleId, source, destination, date },
        { abortEarly: false },
      );

      if (!selectedDriver || !selectedVehicle) {
        setError('Select an available driver and vehicle.');
        return;
      }

      const newTrip: Trip = {
        id: `trip-${Date.now()}`,
        driverId: validatedDetails.driverId,
        vehicleId: validatedDetails.vehicleId,
        source: validatedDetails.source,
        destination: validatedDetails.destination,
        date: validatedDetails.date,
        status: 'Ongoing',
      };

      setError('');
      onCreateTrip(newTrip);
    } catch (error) {
      if (error instanceof ValidationError) {
        setError(error.errors.join('\n'));
        return;
      }

      throw error;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to trips"
          >
            <Icon name="arrow-back" size={23} color="#25344e" />
          </Pressable>
          <Text style={styles.headerTitle}>Create Trip</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <DropdownField
            label="Driver"
            placeholder="Select Driver"
            value={selectedDriver?.name || ''}
            options={drivers
              .filter(driver => driver.status === 'Active')
              .map(driver => ({ id: driver.id, label: driver.name }))}
            onSelect={option => setDriverId(option.id)}
          />

          <DropdownField
            label="Vehicle"
            placeholder="Select Vehicle"
            value={selectedVehicle?.plateNumber || ''}
            options={vehicles
              .filter(vehicle => vehicle.status !== 'In Maintenance')
              .map(vehicle => ({
                id: vehicle.id,
                label: `${vehicle.plateNumber} (${vehicle.type})`,
              }))}
            onSelect={option => setVehicleId(option.id)}
          />

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Source</Text>
            <TextInput
              style={styles.textField}
              value={source}
              onChangeText={setSource}
              placeholder="Enter source location"
              placeholderTextColor="#7b8495"
              accessibilityLabel="Source location"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Destination</Text>
            <TextInput
              style={styles.textField}
              value={destination}
              onChangeText={setDestination}
              placeholder="Enter destination location"
              placeholderTextColor="#7b8495"
              accessibilityLabel="Destination location"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Trip Date</Text>
            <View style={styles.dateField}>
              <TextInput
                style={styles.dateInput}
                value={date}
                onChangeText={setDate}
                placeholder="Select date"
                placeholderTextColor="#7b8495"
                accessibilityLabel="Trip date"
              />
              <Icon name="calendar-today" size={19} color="#536078" />
            </View>
          </View>

          {error ? (
            <Text style={styles.errorText} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.createButton,
              pressed && styles.createButtonPressed,
            ]}
            onPress={handleCreateTrip}
            accessibilityRole="button"
          >
            <Text style={styles.createButtonText}>Create Trip</Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CreateTripScreen;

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
  form: {
    paddingTop: 10,
    paddingBottom: 24,
  },
  fieldGroup: {
    marginBottom: 13,
  },
  fieldLabel: {
    marginBottom: 6,
    color: '#263650',
    fontSize: 15,
    fontWeight: '500',
  },
  textField: {
    height: 42,
    borderWidth: 1,
    borderColor: '#dce2eb',
    borderRadius: 9,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    color: '#263650',
    fontSize: 13,
  },
  dateField: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dce2eb',
    borderRadius: 9,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  dateInput: {
    flex: 1,
    height: 40,
    paddingVertical: 0,
    color: '#263650',
    fontSize: 13,
  },
  errorText: {
    marginBottom: 10,
    color: '#c83c42',
    fontSize: 12,
  },
  createButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    marginTop: 4,
    backgroundColor: '#2878ed',
  },
  createButtonPressed: {
    backgroundColor: '#1d63ca',
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
