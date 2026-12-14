import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { getCurrentPlace } from '@/services/location';
import type { Coordinates } from '@/types/trip';
import { showActionError } from '@/utils/alerts';

type Props = {
  coords: Coordinates | null;
  onChange: (coords: Coordinates | null, placeName: string | null) => void;
};

// Tags the trip with the phone's current GPS position, so it can be shown on the map.
export function LocationTagger({ coords, onChange }: Props) {
  const [busy, setBusy] = useState(false);

  const tagCurrentLocation = async () => {
    setBusy(true);
    try {
      const place = await getCurrentPlace();
      onChange(place.coords, place.label);
    } catch (error) {
      showActionError('Could not get your location', error);
    } finally {
      setBusy(false);
    }
  };

  if (coords) {
    return (
      <View style={[styles.box, styles.tagged]}>
        <Ionicons name="location" size={20} color={colors.primary} />
        <Text style={styles.coordsText}>
          Location tagged ({coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)})
        </Text>
        <Pressable onPress={() => onChange(null, null)} hitSlop={8}>
          <Ionicons name="close-circle" size={22} color={colors.textMuted} />
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable
      onPress={tagCurrentLocation}
      disabled={busy}
      style={({ pressed }) => [styles.box, styles.button, (pressed || busy) && styles.dimmed]}
    >
      {busy ? <ActivityIndicator color={colors.primary} /> : <Ionicons name="navigate-outline" size={20} color={colors.primary} />}
      <Text style={styles.buttonText}>{busy ? 'Finding your location...' : 'Use my current location'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  button: { borderWidth: 1.5, borderColor: colors.primary, justifyContent: 'center' },
  buttonText: { color: colors.primary, fontWeight: '600' },
  tagged: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  coordsText: { flex: 1, color: colors.text, fontSize: 14 },
  dimmed: { opacity: 0.6 },
});
