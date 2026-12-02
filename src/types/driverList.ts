import type { Driver } from '../data/drivers';

export type DriverListProps = {
  drivers: Driver[];
  onBack: () => void;
  onSelectDriver: (driver: Driver) => void;
  onAddDriver: () => void;
};