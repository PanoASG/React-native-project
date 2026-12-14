import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { PrimaryButton } from '@/components/PrimaryButton';
import { StateView } from '@/components/StateView';
import { colors, spacing } from '@/constants/theme';
import { useTrip } from '@/hooks/useTrip';
import type { Coordinates } from '@/types/trip';

// OpenStreetMap's embeddable map with a pin. It needs no API key, so it works the same
// in Expo Go and in the Android APK.
function buildMapUrl({ latitude, longitude }: Coordinates) {
  const delta = 0.02;
  const bbox = [longitude - delta, latitude - delta, longitude + delta, latitude + delta].join(',');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;
}

// Opens the phone's own maps app at the trip location (Apple Maps on iOS, Google Maps on Android).
function openInMapsApp({ latitude, longitude }: Coordinates, label: string) {
  const name = encodeURIComponent(label);
  const url =
    Platform.OS === 'ios'
      ? `https://maps.apple.com/?ll=${latitude},${longitude}&q=${name}`
      : `geo:${latitude},${longitude}?q=${latitude},${longitude}(${name})`;
  Linking.openURL(url);
}

export default function TripMapScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { trip, loading, error, retry } = useTrip(id);
  const [mapFailed, setMapFailed] = useState(false);
  const insets = useSafeAreaInsets();

  if (loading) {
    return <StateView type="loading" />;
  }

  if (error || !trip) {
    return <StateView type="error" message={error ?? 'Trip not found.'} onRetry={retry} />;
  }

  if (!trip.coords) {
    return (
      <StateView type="empty" title="No location" message="This trip has no location tagged. Edit the trip to add one." />
    );
  }

  const coords = trip.coords;

  return (
    <View style={styles.container}>
      {mapFailed ? (
        <StateView type="error" message="The map could not be loaded. Check your connection." onRetry={() => setMapFailed(false)} />
      ) : (
        <WebView
          source={{ uri: buildMapUrl(coords) }}
          style={styles.map}
          startInLoadingState
          renderLoading={() => (
            <View style={styles.mapLoading}>
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          )}
          onError={() => setMapFailed(true)}
        />
      )}

      <View style={[styles.info, { paddingBottom: spacing.lg + insets.bottom }]}>
        <Text style={styles.title}>{trip.title}</Text>
        <Text style={styles.location}>{trip.location}</Text>
        <Text style={styles.coords}>
          {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
        </Text>
        <PrimaryButton title="Open in Maps" variant="outline" onPress={() => openInMapsApp(coords, trip.title)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  map: { flex: 1 },
  mapLoading: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  info: {
    padding: spacing.lg,
    gap: spacing.xs,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  location: { fontSize: 15, color: colors.textMuted },
  coords: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.sm },
});
