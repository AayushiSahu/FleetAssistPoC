import type { FleetAlert } from '../data/alerts';
import type { Driver } from '../data/drivers';
import type { Trip } from '../data/trips';
import type { Vehicle } from '../data/vehicles';

export type AuthState = {
  uid: string | null;
  email: string | null;
  username: string;
};

export type DriverState = {
  drivers: Driver[];
  selectedDriverId: string | null;
};

export type VehicleState = {
  vehicles: Vehicle[];
  selectedVehicleId: string | null;
};

export type TripState = {
  trips: Trip[];
};

export type AlertState = {
  alerts: FleetAlert[];
};

export type ThemeState = {
  darkMode: boolean;
  notificationsEnabled: boolean;
  locationServicesEnabled: boolean;
  language: string;
};
