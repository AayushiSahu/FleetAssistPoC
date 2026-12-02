import type { Driver } from '../data/drivers';

export type DriverDetailsProps = {
  driver: Driver;
  onBack: () => void;
  onSave: (driver: Driver) => void;
  onDelete: () => void;
};

export type DetailRowProps = {
  icon: 'license' | 'phone' | 'trips' | 'date';
  label: string;
  value: string;
  editing?: boolean;
  onChangeText?: (value: string) => void;
  keyboardType?: 'default' | 'phone-pad';
};
