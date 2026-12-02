import type { Trip } from '../data/trips';

export type TripListProps = {
  trips: Trip[];
  onBack: () => void;
  onCreateTrip: () => void;
};

export type TripFilter = 'All' | 'Ongoing' | 'Completed';
