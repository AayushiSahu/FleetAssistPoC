import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { FirebaseError, getApp, getApps, initializeApp } from 'firebase/app';
import type { FirebaseOptions } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from '@firebase/auth';
import { getFirestore } from 'firebase/firestore';
import googleServices from '../../android/app/google-services.json';

const androidClient = googleServices.client.find(
  client =>
    client.client_info.android_client_info.package_name ===
    'com.fleetassistpoc',
);

if (!androidClient) {
  throw new Error(
    'Firebase config has no Android client for com.fleetassistpoc.',
  );
}

const firebaseOptions: FirebaseOptions = {
  apiKey: androidClient.api_key[0]?.current_key,
  appId: androidClient.client_info.mobilesdk_app_id,
  projectId: googleServices.project_info.project_id,
  messagingSenderId: googleServices.project_info.project_number,
  storageBucket: googleServices.project_info.storage_bucket,
  authDomain: `${googleServices.project_info.project_id}.firebaseapp.com`,
};

if (!firebaseOptions.apiKey) {
  throw new Error('Firebase config is missing the Android API key.');
}

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseOptions);

const firebaseAuthStorage = createAsyncStorage('firebase-auth');
export const firebasePersistence =
  getReactNativePersistence(firebaseAuthStorage);

const createFirebaseAuth = () => {
  try {
    return initializeAuth(firebaseApp, {
      persistence: firebasePersistence,
    });
  } catch (error) {
    if (
      error instanceof FirebaseError &&
      error.code === 'auth/already-initialized'
    ) {
      return getAuth(firebaseApp);
    }

    throw error;
  }
};

export const firebaseAuth = createFirebaseAuth();
export const firestore = getFirestore(firebaseApp);