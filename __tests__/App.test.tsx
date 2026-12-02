/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('../src/services/authService', () => ({
  authService: {
    signIn: jest.fn(),
    signOut: jest.fn(),
    sendPasswordReset: jest.fn(),
    observeAuthState: jest.fn(),
  },
}));

jest.mock('../src/services/fleetService', () => {
  const { initialAlerts } = require('../src/data/alerts');
  const { initialDrivers } = require('../src/data/drivers');
  const { initialTrips } = require('../src/data/trips');
  const { initialVehicles } = require('../src/data/vehicles');

  return {
    fleetService: {
      loadAll: jest.fn().mockResolvedValue({
        drivers: initialDrivers,
        vehicles: initialVehicles,
        trips: initialTrips,
        alerts: initialAlerts,
      }),
      saveUserProfile: jest.fn(),
      createDriver: jest.fn(),
      updateDriver: jest.fn(),
      deleteDriver: jest.fn(),
      createVehicle: jest.fn(),
      updateVehicle: jest.fn(),
      createTrip: jest.fn(),
    },
  };
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App />);
    await Promise.resolve();
    await Promise.resolve();
  });
});
