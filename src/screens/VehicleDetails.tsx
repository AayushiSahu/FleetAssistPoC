import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ValidationError } from 'yup';
import { VEHICLE_DETAIL_ICON_NAMES } from '../constants/icons';
import type {
  VehicleDetailRowProps,
  VehicleDetailsProps,
} from '../types/vehicleDetails';
import { vehicleSchema } from '../validation/vehicleSchema';

const VehicleDetailRow = ({
  icon,
  label,
  value,
  editing = false,
  onChangeText,
}: VehicleDetailRowProps) => (
  <View style={styles.detailRow}>
    <View style={styles.detailHeading}>
      <Icon
        name={VEHICLE_DETAIL_ICON_NAMES[icon]}
        size={18}
        color="#293750"
        style={styles.detailIcon}
        accessible={false}
      />
      <Text style={styles.detailLabel}>{label}</Text>
    </View>
    {editing ? (
      <TextInput
        style={styles.detailInput}
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel={label}
      />
    ) : (
      <Text style={styles.detailValue}>{value}</Text>
    )}
  </View>
);

const VehicleDetails = ({ vehicle, onBack, onSave }: VehicleDetailsProps) => {
  const [editing, setEditing] = useState(false);
  const [type, setType] = useState(vehicle.type);
  const [model, setModel] = useState(vehicle.model);

  useEffect(() => {
    setEditing(false);
    setType(vehicle.type);
    setModel(vehicle.model);
  }, [vehicle]);

  const handleSave = async () => {
    try {
      const validatedDetails = await vehicleSchema.validate(
        { type, model },
        { abortEarly: false },
      );
      onSave({
        ...vehicle,
        ...validatedDetails,
      });
      setEditing(false);
    } catch (error) {
      if (error instanceof ValidationError) {
        Alert.alert('Invalid vehicle details', error.errors.join('\n'));
        return;
      }

      throw error;
    }
  };

  const showLocation = () => {
    Alert.alert(
      'Vehicle Location',
      `${vehicle.plateNumber} is in ${vehicle.location}.`,
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back to vehicles"
          >
            <Icon name="arrow-back" size={23} color="#25344e" />
          </Pressable>
          <Text style={styles.headerTitle}>Vehicle Details</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.vehicleImageContainer}>
          <Image
            source={require('../assets/images/vehicle_image.png')}
            style={styles.vehicleImage}
            resizeMode="contain"
            accessibilityLabel={`${vehicle.type} illustration`}
          />
        </View>

        <View style={styles.vehicleTitleRow}>
          <Text style={styles.plateNumber}>{vehicle.plateNumber}</Text>
          <View
            style={[
              styles.statusBadge,
              vehicle.status === 'Running'
                ? styles.runningBadge
                : vehicle.status === 'Parked'
                ? styles.parkedBadge
                : styles.maintenanceBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                vehicle.status === 'Running'
                  ? styles.runningText
                  : vehicle.status === 'Parked'
                  ? styles.parkedText
                  : styles.maintenanceText,
              ]}
            >
              {vehicle.status}
            </Text>
          </View>
        </View>

        <View style={styles.detailsCard}>
          <VehicleDetailRow
            icon="type"
            label="Type"
            value={type}
            editing={editing}
            onChangeText={setType}
          />
          <VehicleDetailRow
            icon="model"
            label="Model"
            value={model}
            editing={editing}
            onChangeText={setModel}
          />
          <View>
            <VehicleDetailRow
              icon="fuel"
              label="Fuel Level"
              value={`${vehicle.fuelLevel}%`}
            />
            <View
              style={styles.fuelTrack}
              accessibilityRole="progressbar"
              accessibilityValue={{
                min: 0,
                max: 100,
                now: vehicle.fuelLevel,
              }}
            >
              <View
                style={[styles.fuelFill, { width: `${vehicle.fuelLevel}%` }]}
              />
            </View>
          </View>
          <VehicleDetailRow
            icon="service"
            label="Last Service"
            value={vehicle.lastService}
          />
          <VehicleDetailRow
            icon="location"
            label="Location"
            value={vehicle.location}
          />
        </View>

        {editing ? (
          <View style={styles.editActions}>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleSave}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Save Changes</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => {
                setType(vehicle.type);
                setModel(vehicle.model);
                setEditing(false);
              }}
              accessibilityRole="button"
            >
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={showLocation}
              accessibilityRole="button"
            >
              <Icon
                name="location-on"
                size={18}
                color="#ffffff"
                style={styles.mapButtonSymbol}
              />
              <Text style={styles.primaryButtonText}>View on Map</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.editButton,
                pressed && styles.editButtonPressed,
              ]}
              onPress={() => setEditing(true)}
              accessibilityRole="button"
            >
              <Icon
                name="edit"
                size={17}
                color="#2878ed"
                style={styles.editButtonSymbol}
              />
              <Text style={styles.editButtonText}>Edit Vehicle</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default VehicleDetails;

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
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSpacer: {
    width: 38,
  },
  vehicleImageContainer: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleImage: {
    width: 320,
    height: 150,
    resizeMode: 'contain',
  },
  vehicleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    marginBottom: 10,
  },
  plateNumber: {
    color: '#1b2942',
    fontSize: 16,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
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
  detailsCard: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 14,
    marginBottom: 17,
    backgroundColor: '#ffffff',
  },
  detailRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e9ef',
  },
  detailHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 160,
  },
  detailIcon: {
    marginRight: 7,
  },
  detailLabel: {
    color: '#536078',
    fontSize: 14,
  },
  detailValue: {
    color: '#263650',
    fontSize: 14,
    fontWeight: '600',
  },
  detailInput: {
    minWidth: 130,
    paddingVertical: 4,
    color: '#263650',
    fontSize: 16,
    textAlign: 'right',
  },
  fuelTrack: {
    height: 5,
    overflow: 'hidden',
    borderRadius: 3,
    marginBottom: 8,
    marginLeft: 27,
    backgroundColor: '#e5e9ef',
  },
  fuelFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#20a66a',
  },
  primaryButton: {
    height: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#2878ed',
  },
  buttonPressed: {
    backgroundColor: '#1d63ca',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  mapButtonSymbol: {
    marginRight: 7,
  },
  editButton: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#bcd3f8',
    borderRadius: 9,
    marginTop: 8,
    backgroundColor: '#ffffff',
  },
  editButtonPressed: {
    backgroundColor: '#f2f7ff',
  },
  editButtonSymbol: {
    marginRight: 7,
  },
  editButtonText: {
    color: '#2878ed',
    fontSize: 15,
    fontWeight: '600',
  },
  editActions: {
    gap: 8,
  },
  secondaryButton: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd3df',
    borderRadius: 9,
    backgroundColor: '#ffffff',
  },
  secondaryButtonText: {
    color: '#536078',
    fontSize: 15,
    fontWeight: '600',
  },
});
