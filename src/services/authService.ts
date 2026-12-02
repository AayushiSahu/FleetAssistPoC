import {
  inMemoryPersistence,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from '@firebase/auth';
import type { User } from '@firebase/auth';
import type { AuthSession } from '../types/auth';
import { firebaseAuth, firebasePersistence } from './firebase';

const toAuthSession = (user: User): AuthSession => {
  if (!user.email) {
    throw new Error('The signed-in Firebase account does not have an email.');
  }

  return {
    uid: user.uid,
    email: user.email,
    username: user.displayName || user.email.split('@')[0],
  };
};

export const authService = {
  async signIn(
    email: string,
    password: string,
    rememberMe: boolean,
  ): Promise<AuthSession> {
    await setPersistence(
      firebaseAuth,
      rememberMe ? firebasePersistence : inMemoryPersistence,
    );
    const credential = await signInWithEmailAndPassword(
      firebaseAuth,
      email.trim(),
      password,
    );
    return toAuthSession(credential.user);
  },

  async signOut(): Promise<void> {
    await firebaseSignOut(firebaseAuth);
  },

  async sendPasswordReset(email: string): Promise<void> {
    await sendPasswordResetEmail(firebaseAuth, email.trim());
  },

  observeAuthState(
    onChange: (session: AuthSession | null) => void,
    onError: (error: Error) => void,
  ): () => void {
    return onAuthStateChanged(
      firebaseAuth,
      user => {
        if (!user) {
          onChange(null);
          return;
        }

        try {
          onChange(toAuthSession(user));
        } catch (error) {
          onError(
            error instanceof Error
              ? error
              : new Error('Unable to read the Firebase account.'),
          );
        }
      },
      onError,
    );
  },
};
