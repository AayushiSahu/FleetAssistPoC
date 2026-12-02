export type AppScreen =
  | 'splash'
  | 'login'
  | 'dashboard'
  | 'drivers'
  | 'driverDetails'
  | 'vehicles'
  | 'vehicleDetails'
  | 'trips'
  | 'createTrip'
  | 'alerts'
  | 'map'
  | 'profile'
  | 'settings';

export const INITIAL_APP_SCREEN: AppScreen = 'splash';
