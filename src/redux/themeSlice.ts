import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  INITIAL_LANGUAGE,
  INITIAL_PREFERENCES,
} from '../constants/app';
import type { ThemeState } from '../types/redux';

const initialState: ThemeState = {
  ...INITIAL_PREFERENCES,
  language: INITIAL_LANGUAGE,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
    },
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload;
    },
    setLocationServicesEnabled(state, action: PayloadAction<boolean>) {
      state.locationServicesEnabled = action.payload;
    },
    setLanguage(state, action: PayloadAction<string>) {
      state.language = action.payload;
    },
  },
});

export const {
  setDarkMode,
  setLanguage,
  setLocationServicesEnabled,
  setNotificationsEnabled,
} = themeSlice.actions;
export default themeSlice.reducer;
