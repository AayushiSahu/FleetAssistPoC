import { createAsyncThunk } from '@reduxjs/toolkit';
import { fleetService } from '../services/fleetService';
import type { FleetDataSnapshot } from '../types/firebase';

export const loadFleetData = createAsyncThunk<FleetDataSnapshot>(
  'fleet/loadData',
  () => fleetService.loadAll(),
);
