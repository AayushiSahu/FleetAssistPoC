import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { initialTrips } from '../data/trips';
import type { TripState } from '../types/redux';
import type { Trip } from '../data/trips';
import { fleetService } from '../services/fleetService';
import { loadFleetData } from './fleetThunks';

const initialState: TripState = {
  trips: initialTrips,
};

export const createTripRecord = createAsyncThunk(
  'trips/createRecord',
  (trip: Trip) => fleetService.createTrip(trip),
);

const tripSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadFleetData.fulfilled, (state, action) => {
        state.trips = action.payload.trips;
      })
      .addCase(createTripRecord.fulfilled, (state, action) => {
        state.trips.unshift(action.payload);
      });
  },
});

export default tripSlice.reducer;
