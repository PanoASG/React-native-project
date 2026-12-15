import * as Location from 'expo-location';

import { PermissionDeniedError } from '@/services/media';
import type { Coordinates } from '@/types/trip';
import { withTimeout } from '@/utils/timeout';

export type CurrentPlace = {
  coords: Coordinates;
  // A readable place name such as "Rome, Italy", or null if it could not be found.
  label: string | null;
};

export async function getCurrentPlace(): Promise<CurrentPlace> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) {
    throw new PermissionDeniedError('Location access is needed to tag your trip. You can allow it in Settings.');
  }

  if (!(await Location.hasServicesEnabledAsync())) {
    throw new Error('Location is turned off on this device. Turn on location (GPS) and try again.');
  }

  // A fresh GPS fix can take a while (or never come indoors), so fall back to the last known position.
  const position =
    (await withTimeout(Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }), 15_000).catch(
      () => null,
    )) ?? (await Location.getLastKnownPositionAsync());

  if (!position) {
    throw new Error('Could not find your location. Make sure location is on and try again near a window or outside.');
  }
  const coords = { latitude: position.coords.latitude, longitude: position.coords.longitude };

  // Turning coordinates into a place name is a bonus, so a failure here is not an error.
  let label: string | null = null;
  try {
    const [address] = await Location.reverseGeocodeAsync(coords);
    if (address) {
      const parts = [address.city ?? address.subregion ?? address.region, address.country].filter(Boolean);
      label = parts.length ? parts.join(', ') : null;
    }
  } catch {
    label = null;
  }

  return { coords, label };
}
