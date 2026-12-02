export type Driver = {
  id: string;
  name: string;
  licenseNumber: string;
  phone: string;
  totalTrips: number;
  joiningDate: string;
  status: 'Active' | 'Inactive';
  avatarColor: string;
};

export const initialDrivers: Driver[] = [
  {
    id: 'driver-1',
    name: 'Ramesh Kumar',
    licenseNumber: 'TS12345',
    phone: '+91 98765 43210',
    totalTrips: 56,
    joiningDate: '12 Jan 2023',
    status: 'Active',
    avatarColor: '#f1c7a8',
  },
  {
    id: 'driver-2',
    name: 'Suresh Reddy',
    licenseNumber: 'AP67890',
    phone: '+91 98765 43211',
    totalTrips: 42,
    joiningDate: '08 Mar 2023',
    status: 'Active',
    avatarColor: '#e5b3a5',
  },
  {
    id: 'driver-3',
    name: 'Vikram Singh',
    licenseNumber: 'TS54321',
    phone: '+91 98765 43212',
    totalTrips: 31,
    joiningDate: '22 Jun 2023',
    status: 'Inactive',
    avatarColor: '#d8b49a',
  },
  {
    id: 'driver-4',
    name: 'Arun Sharma',
    licenseNumber: 'KA98765',
    phone: '+91 98765 43213',
    totalTrips: 28,
    joiningDate: '14 Sep 2023',
    status: 'Active',
    avatarColor: '#d9baa2',
  },
  {
    id: 'driver-5',
    name: 'Kiran Patel',
    licenseNumber: 'MH11223',
    phone: '+91 98765 43214',
    totalTrips: 19,
    joiningDate: '05 Feb 2024',
    status: 'Active',
    avatarColor: '#e6c1a8',
  },
];
