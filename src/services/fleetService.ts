import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { initialAlerts } from '../data/alerts';
import type { FleetAlert } from '../data/alerts';
import { initialDrivers } from '../data/drivers';
import type { Driver } from '../data/drivers';
import { initialTrips } from '../data/trips';
import type { Trip } from '../data/trips';
import type { UserProfile } from '../data/users';
import { initialVehicles } from '../data/vehicles';
import type { Vehicle } from '../data/vehicles';
import type { FleetDataSnapshot } from '../types/firebase';
import type { AuthSession } from '../types/auth';
import { firestore } from './firebase';

type Entity = { id: string };

const loadCollection = async <T extends Entity>(
  name: string,
  seeds: T[],
): Promise<T[]> => {
  const snapshot = await getDocs(collection(firestore, name));

  if (snapshot.empty) {
    await Promise.all(
      seeds.map(item =>
        setDoc(doc(firestore, name, item.id), item, { merge: true }),
      ),
    );
    return seeds;
  }

  return snapshot.docs.map(
    document => ({ ...document.data(), id: document.id }) as T,
  );
};

const saveEntity = async <T extends Entity>(
  name: string,
  item: T,
): Promise<T> => {
  await setDoc(doc(firestore, name, item.id), item, { merge: true });
  return item;
};

const deleteEntity = async (name: string, id: string): Promise<string> => {
  await deleteDoc(doc(firestore, name, id));
  return id;
};

const saveUserProfile = async (session: AuthSession): Promise<UserProfile> => {
  const userDocument = doc(firestore, 'users', session.uid);
  const existingUser = await getDoc(userDocument);
  const existingData = existingUser.exists() ? existingUser.data() : undefined;
  const userProfile: UserProfile = {
    id: session.uid,
    email: session.email,
    username:
      typeof existingData?.username === 'string'
        ? existingData.username
        : session.username,
    role:
      typeof existingData?.role === 'string'
        ? existingData.role
        : 'Manager',
  };

  await setDoc(userDocument, userProfile, { merge: true });
  return userProfile;
};

export const fleetService = {
  async loadAll(): Promise<FleetDataSnapshot> {
    const [drivers, vehicles, trips, alerts] = await Promise.all([
      loadCollection<Driver>('drivers', initialDrivers),
      loadCollection<Vehicle>('vehicles', initialVehicles),
      loadCollection<Trip>('trips', initialTrips),
      loadCollection<FleetAlert>('alerts', initialAlerts),
    ]);

    return { drivers, vehicles, trips, alerts };
  },
  saveUserProfile,
  createDriver: (driver: Driver) => saveEntity('drivers', driver),
  updateDriver: (driver: Driver) => saveEntity('drivers', driver),
  deleteDriver: (id: string) => deleteEntity('drivers', id),
  createVehicle: (vehicle: Vehicle) => saveEntity('vehicles', vehicle),
  updateVehicle: (vehicle: Vehicle) => saveEntity('vehicles', vehicle),
  createTrip: (trip: Trip) => saveEntity('trips', trip),
};