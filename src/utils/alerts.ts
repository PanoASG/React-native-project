import { Alert, Linking } from 'react-native';

import { PermissionDeniedError } from '@/services/media';

// Shows an error to the user. For a denied permission it also offers a shortcut to the app's settings.
export function showActionError(title: string, error: unknown) {
  if (error instanceof PermissionDeniedError) {
    Alert.alert('Permission needed', error.message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: () => Linking.openSettings() },
    ]);
    return;
  }
  const message = error instanceof Error && error.message ? error.message : 'Please try again.';
  Alert.alert(title, message);
}
