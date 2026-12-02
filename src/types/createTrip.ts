import type { Driver } from '../data/drivers';
import type { Trip } from '../data/trips';
import type { Vehicle } from '../data/vehicles';

export type CreateTripScreenProps = {
  drivers: Driver[];
  vehicles: Vehicle[];
  onBack: () => void;
  onCreateTrip: (trip: Trip) => void;
};

export type DropdownOption = {
  id: string;
  label: string;
};

export type DropdownFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  options: DropdownOption[];
  onSelect: (option: DropdownOption) => void;
};
