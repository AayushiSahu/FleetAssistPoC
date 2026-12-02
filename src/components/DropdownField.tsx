import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import type { DropdownFieldProps } from '../types/createTrip';

const DropdownField = ({
  label,
  placeholder,
  value,
  options,
  onSelect,
}: DropdownFieldProps) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable
        style={styles.dropdown}
        onPress={() => setOpen(current => !current)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || placeholder}`}
      >
        <Text style={[styles.dropdownValue, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Icon
          name={open ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={22}
          color="#69768c"
        />
      </Pressable>
      {open ? (
        <View style={styles.dropdownOptions}>
          {options.length ? (
            options.map(option => (
              <Pressable
                key={option.id}
                style={styles.dropdownOption}
                onPress={() => {
                  onSelect(option);
                  setOpen(false);
                }}
              >
                <Text style={styles.dropdownOptionText}>{option.label}</Text>
              </Pressable>
            ))
          ) : (
            <Text style={styles.emptyOptions}>No options available.</Text>
          )}
        </View>
      ) : null}
    </View>
  );
};

export default DropdownField;

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: 13,
  },
  fieldLabel: {
    marginBottom: 6,
    color: '#263650',
    fontSize: 15,
    fontWeight: '500',
  },
  dropdown: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#dce2eb',
    borderRadius: 9,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
  },
  dropdownValue: {
    flex: 1,
    color: '#263650',
    fontSize: 14,
    fontWeight: '600',
  },
  placeholder: {
    color: '#7b8495',
  },
  dropdownOptions: {
    maxHeight: 160,
    borderWidth: 1,
    borderColor: '#dce2eb',
    borderRadius: 9,
    marginTop: 4,
    backgroundColor: '#ffffff',
  },
  dropdownOption: {
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e9ef',
  },
  dropdownOptionText: {
    color: '#263650',
    fontSize: 13,
  },
  emptyOptions: {
    padding: 12,
    color: '#6b778c',
    fontSize: 12,
  },
});
