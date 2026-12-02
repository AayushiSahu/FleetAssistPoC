import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import type { PersistConfig } from 'redux-persist';
import alertReducer from './alertSlice';
import authReducer from './authSlice';
import driverReducer from './driverSlice';
import themeReducer from './themeSlice';
import tripReducer from './tripSlice';
import vehicleReducer from './vehicleSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  drivers: driverReducer,
  vehicles: vehicleReducer,
  trips: tripReducer,
  alerts: alertReducer,
  theme: themeReducer,
});

const persistConfig: PersistConfig<ReturnType<typeof rootReducer>> = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'drivers', 'vehicles', 'trips', 'alerts', 'theme'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
