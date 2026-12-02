import type { Vehicle } from '../data/vehicles';

export type VehicleDetailsProps = {
  vehicle: Vehicle;
  onBack: () => void;
  onSave: (vehicle: Vehicle) => void;
};

export type VehicleDetailRowProps = {
  icon: 'type' | 'model' | 'fuel' | 'service' | 'location';
  label: string;
  value: string;
  editing?: boolean;
  onChangeText?: (value: string) => void;
};
