export type TripStatus = 'Ongoing' | 'Completed' | 'Cancelled';

export type Trip = {
  id: string;
  driverId: string;
  vehicleId: string;
  source: string;
  destination: string;
  date: string;
  status: TripStatus;
};

export const initialTrips: Trip[] = [
  {
    id: 'trip-1',
    driverId: 'driver-1',
    vehicleId: 'vehicle-1',
    source: 'Indore',
    destination: 'Bangalore',
    date: '12 Jan 2024',
    status: 'Ongoing',
  },
  {
    id: 'trip-2',
    driverId: 'driver-2',
    vehicleId: 'vehicle-2',
    source: 'Chennai',
    destination: 'Hyderabad',
    date: '10 Jan 2024',
    status: 'Completed',
  },
  {
    id: 'trip-3',
    driverId: 'driver-3',
    vehicleId: 'vehicle-3',
    source: 'Pune',
    destination: 'Mumbai',
    date: '08 Jan 2024',
    status: 'Completed',
  },
  {
    id: 'trip-4',
    driverId: 'driver-4',
    vehicleId: 'vehicle-4',
    source: 'Delhi',
    destination: 'Jaipur',
    date: '05 Jan 2024',
    status: 'Cancelled',
  },
];
