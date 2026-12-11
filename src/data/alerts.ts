export type AlertSeverity = 'High' | 'Medium' | 'Low';

export type FleetAlert = {
  id: string;
  title: string;
  vehiclePlate: string;
  time: string;
  severity: AlertSeverity;
  icon: string;
};

export const initialAlerts: FleetAlert[] = [
  {
    id: 'alert-1',
    title: 'Overspeed Detected',
    vehiclePlate: 'TS09AB1234',
    time: '10:30 AM',
    severity: 'High',
    icon: 'overspeed',
  },
  {
    id: 'alert-2',
    title: 'Harsh Braking',
    vehiclePlate: 'TS08XY9876',
    time: '09:45 AM',
    severity: 'Medium',
    icon: 'harsh-braking',
  },
  {
    id: 'alert-3',
    title: 'Geofence Exit',
    vehiclePlate: 'TS09EF1122',
    time: '08:20 AM',
    severity: 'High',
    icon: 'location-off',
  },
  {
    id: 'alert-4',
    title: 'Low Fuel',
    vehiclePlate: 'TS07GH3344',
    time: '07:10 AM',
    severity: 'Medium',
    icon: 'fuel',
  },
  {
    id: 'alert-5',
    title: 'Idle Vehicle',
    vehiclePlate: 'TS11JK5566',
    time: '06:55 AM',
    severity: 'Low',
    icon: 'vehicle-idle',
  },
];
