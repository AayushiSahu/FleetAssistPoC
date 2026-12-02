import type { Vehicle } from '../data/vehicles';

export type MapViewScreenProps = {
  vehicles: Vehicle[];
  onBack: () => void;
};
