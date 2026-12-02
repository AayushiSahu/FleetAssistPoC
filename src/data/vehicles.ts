export type VehicleStatus = 'Running' | 'Parked' | 'In Maintenance';

export type Vehicle = {
  id: string;
  plateNumber: string;
  type: string;
  status: VehicleStatus;
  model: string;
  fuelLevel: number;
  lastService: string;
  location: string;
};

export const initialVehicles: Vehicle[] = [
  {
    id: 'vehicle-1',
    plateNumber: 'TS09AB1234',
    type: 'Truck',
    status: 'Running',
    model: 'Tata 1618',
    fuelLevel: 70,
    lastService: '12 Dec 2023',
    location: 'Hyderabad',
  },
  {
    id: 'vehicle-2',
    plateNumber: 'TS08XY9876',
    type: 'Trailer',
    status: 'Parked',
    model: 'Ashok Leyland 3520',
    fuelLevel: 54,
    lastService: '03 Nov 2023',
    location: 'Secunderabad',
  },
  {
    id: 'vehicle-3',
    plateNumber: 'TS09EF1122',
    type: 'Truck',
    status: 'In Maintenance',
    model: 'BharatBenz 1923',
    fuelLevel: 18,
    lastService: '28 Oct 2023',
    location: 'Warangal',
  },
  {
    id: 'vehicle-4',
    plateNumber: 'TS07GH3344',
    type: 'Van',
    status: 'Running',
    model: 'Tata Winger',
    fuelLevel: 82,
    lastService: '20 Dec 2023',
    location: 'Hyderabad',
  },
  {
    id: 'vehicle-5',
    plateNumber: 'TS11JK5566',
    type: 'Truck',
    status: 'Parked',
    model: 'Eicher Pro 3015',
    fuelLevel: 46,
    lastService: '15 Nov 2023',
    location: 'Nizamabad',
  },
];
