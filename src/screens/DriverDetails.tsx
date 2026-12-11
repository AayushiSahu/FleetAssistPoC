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
import { DRIVER_DETAIL_ICON_NAMES } from '../constants/icons';
import type { DetailRowProps, DriverDetailsProps } from '../types/driverDetails';
import getInitials from '../utils/getInitials';
import { driverSchema } from '../validation/driverSchema';

const DetailRow = ({
  icon,
  label,
  value,
  editing = false,
  onChangeText,
  keyboardType = 'default',
}: DetailRowProps) => (
  <View style={styles.detailRow}>
    <View style={styles.detailHeading}>
      <Icon
        name={DRIVER_DETAIL_ICON_NAMES[icon]}
        size={18}
        color="#0d131e"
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
        keyboardType={keyboardType}
        accessibilityLabel={label}
      />
    ) : (
      <Text style={styles.detailValue}>{value}</Text>
    )}
  </View>
);

const DriverDetails = ({
  driver,
  onBack,
  onSave,
  onDelete,
}: DriverDetailsProps) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(driver.name);
  const [licenseNumber, setLicenseNumber] = useState(driver.licenseNumber);
  const [phone, setPhone] = useState(driver.phone);

  useEffect(() => {
    setEditing(false);
    setName(driver.name);
    setLicenseNumber(driver.licenseNumber);
    setPhone(driver.phone);
  }, [driver]);

  const initials = getInitials(driver.name);

  const handleSave = async () => {
    try {
      const validatedDetails = await driverSchema.validate(
        { name, licenseNumber, phone },
        { abortEarly: false },
      );
      onSave({
        ...driver,
        ...validatedDetails,
      });
      setEditing(false);
    } catch (error) {
      if (error instanceof ValidationError) {
        Alert.alert('Invalid driver details', error.errors.join('\n'));
        return;
      }

      throw error;
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      'Delete driver?',
      `Remove ${driver.name} from the driver list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ],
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
            accessibilityLabel="Back to drivers">
            <Icon name="arrow-back" size={23} color="#25344e" />
          </Pressable>
          <Text style={styles.headerTitle}>Driver Details</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.profile}>
          <View
            >
            <Image
                  source={require('../assets/images/user_image.png')}
                  style={styles.avatarImage}
                />
          </View>
          {editing ? (
            <TextInput
              style={styles.nameInput}
              value={name}
              onChangeText={setName}
              accessibilityLabel="Driver name"
            />
          ) : (
            <Text style={styles.name}>{driver.name}</Text>
          )}
          <View
            style={[
              styles.statusBadge,
              driver.status === 'Active'
                ? styles.activeBadge
                : styles.inactiveBadge,
            ]}>
            <Text
              style={[
                styles.statusText,
                driver.status === 'Active'
                  ? styles.activeText
                  : styles.inactiveText,
              ]}>
              {driver.status}
            </Text>
          </View>
        </View>

        <View style={styles.detailsCard}>
          <DetailRow
            icon="license"
            label="License Number"
            value={editing ? licenseNumber : driver.licenseNumber}
            editing={editing}
            onChangeText={setLicenseNumber}
          />
          <DetailRow
            icon="phone"
            label="Phone Number"
            value={editing ? phone : driver.phone}
            editing={editing}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <DetailRow
            icon="trips"
            label="Total Trips"
            value={String(driver.totalTrips)}
          />
          <DetailRow
            icon="date"
            label="Joining Date"
            value={driver.joiningDate}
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
              accessibilityRole="button">
              <Text style={styles.primaryButtonText}>Save Changes</Text>
            </Pressable>
            <Pressable
              style={styles.cancelButton}
              onPress={() => {
                setName(driver.name);
                setLicenseNumber(driver.licenseNumber);
                setPhone(driver.phone);
                setEditing(false);
              }}
              accessibilityRole="button">
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => setEditing(true)}
            accessibilityRole="button">
            <View style={styles.actionButtonContent}>
            <Icon name="edit" size={17} color="#ffffff" style={styles.editIcon} />
            <Text style={styles.primaryButtonText}>Edit Driver</Text>
            </View>
          </Pressable>
        )}

        {!editing ? (
          <Pressable
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && styles.deleteButtonPressed,
            ]}
            onPress={confirmDelete}
            accessibilityRole="button">
            <View style={styles.actionButtonContent}>
              <Icon name="delete-outline" size={17} color="#d83c3c" style={styles.deleteIcon} />
              <Text style={styles.deleteButtonText}>Delete Driver</Text>
            </View>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
};

export default DriverDetails;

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
  profile: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 19,
  },
  avatar: {
    width: 86,
    height: 86,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 43,
    marginBottom: 9,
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
  avatarText: {
    color: '#293750',
    fontSize: 22,
    fontWeight: '700',
  },
  name: {
    color: '#1b2942',
    fontSize: 20,
    fontWeight: '700',
  },
  nameInput: {
    minWidth: 180,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#d8deea',
    borderRadius: 7,
    color: '#1b2942',
    fontSize: 16,
    textAlign: 'center',
  },
  statusBadge: {
    paddingHorizontal: 13,
    paddingVertical: 5,
    borderRadius: 14,
    marginTop: 7,
  },
  activeBadge: {
    backgroundColor: '#d9f4e8',
  },
  inactiveBadge: {
    backgroundColor: '#ffe1e1',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  activeText: {
    color: '#13885a',
  },
  inactiveText: {
    color: '#c83c42',
  },
  detailsCard: {
    paddingHorizontal: 18,
    paddingVertical: 3,
    borderRadius: 15,
    marginBottom: 18,
    backgroundColor: '#ffffff',
  },
  detailRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e9ef',
  },
  detailLabel: {
    color: '#536078',
    fontSize: 13,
  },
  detailHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 160,
  },
  detailIcon: {
    marginRight: 7,
  },
  detailValue: {
    color: '#263650',
    fontSize: 11,
    fontWeight: '600',
  },
  detailInput: {
    minWidth: 126,
    paddingVertical: 4,
    color: '#263650',
    fontSize: 19,
    textAlign: 'right',
  },
  primaryButton: {
    height: 43,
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
    fontSize: 13,
    fontWeight: '700',
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    marginRight: 7,
  },
  editActions: {
    gap: 8,
  },
  cancelButton: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd3df',
    borderRadius: 9,
    backgroundColor: '#ffffff',
  },
  cancelButtonText: {
    color: '#536078',
    fontSize: 13,
    fontWeight: '600',
  },
  deleteButton: {
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ef5b5b',
    borderRadius: 9,
    marginTop: 9,
    backgroundColor: '#ffffff',
  },
  deleteButtonPressed: {
    backgroundColor: '#fff0f0',
  },
  deleteButtonText: {
    color: '#d83c3c',
    fontSize: 13,
    fontWeight: '700',
  },
  deleteIcon: {
    marginRight: 7,
  },
});