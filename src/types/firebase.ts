import type { FleetAlert } from '../data/alerts';
import type { Driver } from '../data/drivers';
import type { Trip } from '../data/trips';
import type { Vehicle } from '../data/vehicles';

export type FleetDataSnapshot = {
  drivers: Driver[];
  vehicles: Vehicle[];
  trips: Trip[];
  alerts: FleetAlert[];
};
