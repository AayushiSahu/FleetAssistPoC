import type { Vehicle } from '../data/vehicles';

export type VehicleListProps = {
  vehicles: Vehicle[];
  onBack: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onAddVehicle: () => void;
};
