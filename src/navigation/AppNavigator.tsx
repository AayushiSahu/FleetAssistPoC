import React, { useEffect, useState } from 'react';
import { Alert, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  authStateChanged,
  requestPasswordReset,
  signInWithEmail,
  signOutFromFirebase,
  syncUserProfile,
} from '../redux/authSlice';
import {
  createDriverRecord,
  deleteDriverRecord,
  selectDriver,
  updateDriverRecord,
} from '../redux/driverSlice';
import { createTripRecord } from '../redux/tripSlice';
import {
  createVehicleRecord,
  selectVehicle,
  updateVehicleRecord,
} from '../redux/vehicleSlice';
import { loadFleetData } from '../redux/fleetThunks';
import { authService } from '../services/authService';
import {
  setDarkMode,
  setLanguage,
  setLocationServicesEnabled,
  setNotificationsEnabled,
} from '../redux/themeSlice';
import { INITIAL_APP_SCREEN } from './routes';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import type { Driver } from '../data/drivers';
import type { Trip } from '../data/trips';
import type { Vehicle } from '../data/vehicles';
import AlertsScreen from '../screens/AlertsScreen';
import CreateTripScreen from '../screens/CreateTripScreen';
import DashboardScreen from '../screens/DashboardScreen';
import DriverDetails from '../screens/DriverDetails';
import DriverList from '../screens/DriverList';
import LoginScreen from '../screens/LoginScreen';
import MapViewScreen from '../screens/MapView';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import SplashScreen from '../screens/SplashScreen';
import TripList from '../screens/TripList';
import VehicleDetails from '../screens/VehicleDetails';
import VehicleList from '../screens/VehicleList';
import type { AppScreen } from './routes';

const reportBackendError = (error: unknown) => {
  let message: string;
  if (error instanceof Error) {
    message = error.message;
  } else if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    const code =
      'code' in error && typeof error.code === 'string'
        ? ` (${error.code})`
        : '';
    message = `${error.message}${code}`;
  } else {
    message = 'An unknown Firebase error occurred.';
  }

  Alert.alert('Firebase sync failed', message);
};

const AppNavigator = () => {
  const dispatch = useAppDispatch();
  const [screen, setScreen] = useState<AppScreen>(INITIAL_APP_SCREEN);
  const username = useAppSelector(state => state.auth.username);
  const email = useAppSelector(state => state.auth.email);
  const alerts = useAppSelector(state => state.alerts.alerts);
  const { drivers, selectedDriverId } = useAppSelector(
    state => state.drivers,
  );
  const { vehicles, selectedVehicleId } = useAppSelector(
    state => state.vehicles,
  );
  const trips = useAppSelector(state => state.trips.trips);
  const {
    darkMode,
    notificationsEnabled,
    locationServicesEnabled,
    language,
  } = useAppSelector(state => state.theme);

  useEffect(() => {
    return authService.observeAuthState(
      session => {
        dispatch(authStateChanged(session));
        if (!session) {
          setScreen('login');
          return;
        }

        setScreen('dashboard');
        dispatch(syncUserProfile(session))
          .unwrap()
          .then(() => dispatch(loadFleetData()).unwrap())
          .catch(reportBackendError);
      },
      error => {
        dispatch(authStateChanged(null));
        setScreen('login');
        reportBackendError(error);
      },
    );
  }, [dispatch]);

  const selectedDriver = drivers.find(
    driver => driver.id === selectedDriverId,
  );
  const selectedVehicle = vehicles.find(
    vehicle => vehicle.id === selectedVehicleId,
  );

  const handleLogin = async (
    signedInEmail: string,
    password: string,
    rememberMe: boolean,
  ) => {
    await dispatch(
      signInWithEmail({
        email: signedInEmail,
        password,
        rememberMe,
      }),
    ).unwrap();
  };

  const handleForgotPassword = async (recoveryEmail: string) => {
    await dispatch(requestPasswordReset(recoveryEmail)).unwrap();
  };

  const handleSignOut = () => {
    dispatch(signOutFromFirebase()).unwrap().catch(reportBackendError);
  };

  const handleSelectDriver = (driver: Driver) => {
    dispatch(selectDriver(driver.id));
    setScreen('driverDetails');
  };

  const handleSaveDriver = (updatedDriver: Driver) => {
    dispatch(updateDriverRecord(updatedDriver))
      .unwrap()
      .catch(reportBackendError);
  };

  const handleDeleteDriver = () => {
    if (!selectedDriverId) {
      reportBackendError(new Error('No driver is selected for deletion.'));
      return;
    }

    dispatch(deleteDriverRecord(selectedDriverId))
      .unwrap()
      .then(() => setScreen('drivers'))
      .catch(reportBackendError);
  };

  const handleAddDriver = () => {
    const nextNumber = drivers.length + 1;
    dispatch(
      createDriverRecord({
        id: `driver-${Date.now()}`,
        name: `New Driver ${nextNumber}`,
        licenseNumber: `PENDING${String(nextNumber).padStart(4, '0')}`,
        phone: 'Not provided',
        totalTrips: 0,
        joiningDate: 'Today',
        status: 'Active',
        avatarColor: '#d9e8fc',
      }),
    )
      .unwrap()
      .catch(reportBackendError);
  };

  const handleSelectVehicle = (vehicle: Vehicle) => {
    dispatch(selectVehicle(vehicle.id));
    setScreen('vehicleDetails');
  };

  const handleSaveVehicle = (updatedVehicle: Vehicle) => {
    dispatch(updateVehicleRecord(updatedVehicle))
      .unwrap()
      .catch(reportBackendError);
  };

  const handleAddVehicle = () => {
    const nextNumber = vehicles.length + 1;
    dispatch(
      createVehicleRecord({
        id: `vehicle-${Date.now()}`,
        plateNumber: `TS00AA${String(nextNumber).padStart(4, '0')}`,
        type: 'Truck',
        status: 'Parked',
        model: 'Tata 407',
        fuelLevel: 100,
        lastService: 'Not serviced',
        location: 'Hyderabad',
      }),
    )
      .unwrap()
      .catch(reportBackendError);
  };

  const handleCreateTrip = async (trip: Trip): Promise<void> => {
    try {
      await dispatch(createTripRecord(trip)).unwrap();
      setScreen('trips');
    } catch (error) {
      reportBackendError(error);
    }
  };

  let currentScreen: React.ReactNode = <SplashScreen />;
  switch (screen) {
    case 'splash':
      currentScreen = <SplashScreen />;
      break;
    case 'login':
      currentScreen = (
        <LoginScreen
          onLogin={handleLogin}
          onForgotPassword={handleForgotPassword}
        />
      );
      break;
    case 'dashboard':
      currentScreen = (
        <DashboardScreen
          username={username}
          onOpenDrivers={() => setScreen('drivers')}
          onOpenVehicles={() => setScreen('vehicles')}
          onOpenTrips={() => setScreen('trips')}
          onOpenAlerts={() => setScreen('alerts')}
          onOpenMap={() => setScreen('map')}
          onOpenProfile={() => setScreen('profile')}
        />
      );
      break;
    case 'drivers':
      currentScreen = (
        <DriverList
          drivers={drivers}
          onBack={() => setScreen('dashboard')}
          onSelectDriver={handleSelectDriver}
          onAddDriver={handleAddDriver}
        />
      );
      break;
    case 'driverDetails':
      currentScreen = selectedDriver ? (
        <DriverDetails
          key={selectedDriver.id}
          driver={selectedDriver}
          onBack={() => setScreen('drivers')}
          onSave={handleSaveDriver}
          onDelete={handleDeleteDriver}
        />
      ) : (
        <DriverList
          drivers={drivers}
          onBack={() => setScreen('dashboard')}
          onSelectDriver={handleSelectDriver}
          onAddDriver={handleAddDriver}
        />
      );
      break;
    case 'vehicles':
      currentScreen = (
        <VehicleList
          vehicles={vehicles}
          onBack={() => setScreen('dashboard')}
          onSelectVehicle={handleSelectVehicle}
          onAddVehicle={handleAddVehicle}
        />
      );
      break;
    case 'vehicleDetails':
      currentScreen = selectedVehicle ? (
        <VehicleDetails
          key={selectedVehicle.id}
          vehicle={selectedVehicle}
          onBack={() => setScreen('vehicles')}
          onSave={handleSaveVehicle}
        />
      ) : (
        <VehicleList
          vehicles={vehicles}
          onBack={() => setScreen('dashboard')}
          onSelectVehicle={handleSelectVehicle}
          onAddVehicle={handleAddVehicle}
        />
      );
      break;
    case 'trips':
      currentScreen = (
        <TripList
          trips={trips}
          onBack={() => setScreen('dashboard')}
          onCreateTrip={() => setScreen('createTrip')}
        />
      );
      break;
    case 'createTrip':
      currentScreen = (
        <CreateTripScreen
          drivers={drivers}
          vehicles={vehicles}
          onBack={() => setScreen('trips')}
          onCreateTrip={handleCreateTrip}
        />
      );
      break;
    case 'alerts':
      currentScreen = (
        <AlertsScreen
          alerts={alerts}
          onBack={() => setScreen('dashboard')}
        />
      );
      break;
    case 'map':
      currentScreen = (
        <MapViewScreen
          vehicles={vehicles}
          onBack={() => setScreen('dashboard')}
        />
      );
      break;
    case 'profile':
      currentScreen = (
        <ProfileScreen
          username={username}
          email={email ?? ''}
          darkMode={darkMode}
          notificationsEnabled={notificationsEnabled}
          language={language}
          onBack={() => setScreen('dashboard')}
          onOpenSettings={() => setScreen('settings')}
          onSignOut={handleSignOut}
        />
      );
      break;
    case 'settings':
      currentScreen = (
        <SettingsScreen
          darkMode={darkMode}
          notifications={notificationsEnabled}
          locationServices={locationServicesEnabled}
          language={language}
          onBack={() => setScreen('profile')}
          onToggleDarkMode={value => dispatch(setDarkMode(value))}
          onToggleNotifications={value =>
            dispatch(setNotificationsEnabled(value))
          }
          onToggleLocationServices={value =>
            dispatch(setLocationServicesEnabled(value))
          }
          onChangeLanguage={value => dispatch(setLanguage(value))}
        />
      );
      break;
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {currentScreen}
    </SafeAreaProvider>
  );
};

export default AppNavigator;