import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { RatingStars } from '@/components/RatingStars';
import { colors, radius, spacing } from '@/constants/theme';
import type { Trip } from '@/types/trip';
import { formatDate } from '@/utils/format';

export function TripCard({ trip, onPress }: { trip: Trip; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {trip.photo ? (
        <Image source={{ uri: trip.photo }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder]}>
          <Ionicons name="image-outline" size={28} color={colors.textMuted} />
        </View>
      )}

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {trip.title}
          </Text>
          {trip.favourite ? <Ionicons name="heart" size={18} color={colors.danger} /> : null}
        </View>
        <Text style={styles.location} numberOfLines={1}>
          {trip.location}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.date}>{formatDate(trip.date)}</Text>
          <RatingStars rating={trip.rating} size={14} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.sm,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.8 },
  photo: { width: 80, height: 80, borderRadius: radius.md },
  photoPlaceholder: { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, justifyContent: 'center', gap: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text },
  location: { fontSize: 14, color: colors.textMuted },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  date: { fontSize: 13, color: colors.textMuted },
});
