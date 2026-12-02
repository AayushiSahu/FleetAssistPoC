import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { INITIAL_USERNAME } from '../constants/app';
import { authService } from '../services/authService';
import { fleetService } from '../services/fleetService';
import type { AuthSession, SignInCredentials } from '../types/auth';
import type { UserProfile } from '../data/users';
import type { AuthState } from '../types/redux';

const initialState: AuthState = {
  uid: null,
  email: null,
  username: INITIAL_USERNAME,
};

export const signInWithEmail = createAsyncThunk(
  'auth/signInWithEmail',
  (credentials: SignInCredentials) =>
    authService.signIn(
      credentials.email,
      credentials.password,
      credentials.rememberMe,
    ),
);
export const requestPasswordReset = createAsyncThunk(
  'auth/requestPasswordReset',
  (email: string) => authService.sendPasswordReset(email),
);
export const signOutFromFirebase = createAsyncThunk(
  'auth/signOut',
  () => authService.signOut(),
);
export const syncUserProfile = createAsyncThunk(
  'auth/syncUserProfile',
  (session: AuthSession): Promise<UserProfile> =>
    fleetService.saveUserProfile(session),
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStateChanged(state, action: PayloadAction<AuthSession | null>) {
      state.uid = action.payload?.uid ?? null;
      state.email = action.payload?.email ?? null;
      state.username = action.payload?.username ?? INITIAL_USERNAME;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(signInWithEmail.fulfilled, (state, action) => {
        state.uid = action.payload.uid;
        state.email = action.payload.email;
        state.username = action.payload.username;
      })
      .addCase(signOutFromFirebase.fulfilled, state => {
        state.uid = null;
        state.email = null;
        state.username = INITIAL_USERNAME;
      });
  },
});

export const { authStateChanged } = authSlice.actions;
export default authSlice.reducer;
