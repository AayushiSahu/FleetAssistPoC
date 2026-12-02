import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { initialVehicles } from '../data/vehicles';
import type { VehicleState } from '../types/redux';
import type { Vehicle } from '../data/vehicles';
import { fleetService } from '../services/fleetService';
import { loadFleetData } from './fleetThunks';

const initialState: VehicleState = {
  vehicles: initialVehicles,
  selectedVehicleId: null,
};

export const createVehicleRecord = createAsyncThunk(
  'vehicles/createRecord',
  (vehicle: Vehicle) => fleetService.createVehicle(vehicle),
);
export const updateVehicleRecord = createAsyncThunk(
  'vehicles/updateRecord',
  (vehicle: Vehicle) => fleetService.updateVehicle(vehicle),
);

const vehicleSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {
    selectVehicle(state, action: PayloadAction<string>) {
      state.selectedVehicleId = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFleetData.fulfilled, (state, action) => {
        state.vehicles = action.payload.vehicles;
      })
      .addCase(createVehicleRecord.fulfilled, (state, action) => {
        state.vehicles.push(action.payload);
      })
      .addCase(updateVehicleRecord.fulfilled, (state, action) => {
        state.vehicles = state.vehicles.map(vehicle =>
          vehicle.id === action.payload.id ? action.payload : vehicle,
        );
      });
  },
});

export const { selectVehicle } = vehicleSlice.actions;
export default vehicleSlice.reducer;
