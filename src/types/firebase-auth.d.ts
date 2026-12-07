import type { Persistence, ReactNativeAsyncStorage } from 'firebase/auth';

// firebase/auth ships getReactNativePersistence in its React Native build,
// but its public type definitions leave it out. This adds the missing type.
declare module 'firebase/auth' {
  export function getReactNativePersistence(storage: ReactNativeAsyncStorage): Persistence;
}
