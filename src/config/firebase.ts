import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// These keys only identify the Firebase project. Access to data is
// controlled by the Firestore security rules, so they are safe to commit.
const firebaseConfig = {
  apiKey: 'AIzaSyDOLD_Znm40eZkbha2_q6TK3ef6ufyXLYU',
  authDomain: 'trippy-d7e7d.firebaseapp.com',
  projectId: 'trippy-d7e7d',
  storageBucket: 'trippy-d7e7d.firebasestorage.app',
  messagingSenderId: '344181038975',
  appId: '1:344181038975:web:2354d492db43d328ddc44a',
};

// Fast Refresh can run this file again, so reuse the app if it already exists.
const isFirstInit = getApps().length === 0;
const app = isFirstInit ? initializeApp(firebaseConfig) : getApp();

// AsyncStorage persistence keeps the user logged in after the app restarts.
export const auth = isFirstInit
  ? initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) })
  : getAuth(app);

export const db = getFirestore(app);
