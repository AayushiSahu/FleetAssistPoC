import { createSlice } from '@reduxjs/toolkit';
import { initialAlerts } from '../data/alerts';
import type { AlertState } from '../types/redux';
import { loadFleetData } from './fleetThunks';

const initialState: AlertState = {
  alerts: initialAlerts,
};

const alertSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(loadFleetData.fulfilled, (state, action) => {
      state.alerts = action.payload.alerts;
    });
  },
});

export default alertSlice.reducer;
