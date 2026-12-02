import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialDrivers } from '../data/drivers';
import type { DriverState } from '../types/redux';
import type { Driver } from '../data/drivers';
import { fleetService } from '../services/fleetService';
import { loadFleetData } from './fleetThunks';

const initialState: DriverState = {
  drivers: initialDrivers,
  selectedDriverId: null,
};

export const createDriverRecord = createAsyncThunk(
  'drivers/createRecord',
  (driver: Driver) => fleetService.createDriver(driver),
);
export const updateDriverRecord = createAsyncThunk(
  'drivers/updateRecord',
  (driver: Driver) => fleetService.updateDriver(driver),
);
export const deleteDriverRecord = createAsyncThunk(
  'drivers/deleteRecord',
  (id: string) => fleetService.deleteDriver(id),
);

const driverSlice = createSlice({
  name: 'drivers',
  initialState,
  reducers: {
    selectDriver(state, action: PayloadAction<string>) {
      state.selectedDriverId = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFleetData.fulfilled, (state, action) => {
        state.drivers = action.payload.drivers;
      })
      .addCase(createDriverRecord.fulfilled, (state, action) => {
        state.drivers.push(action.payload);
      })
      .addCase(updateDriverRecord.fulfilled, (state, action) => {
        state.drivers = state.drivers.map(driver =>
          driver.id === action.payload.id ? action.payload : driver,
        );
      })
      .addCase(deleteDriverRecord.fulfilled, (state, action) => {
        state.drivers = state.drivers.filter(
          driver => driver.id !== action.payload,
        );
        if (state.selectedDriverId === action.payload) {
          state.selectedDriverId = null;
        }
      });
  },
});

export const { selectDriver } = driverSlice.actions;
export default driverSlice.reducer;
