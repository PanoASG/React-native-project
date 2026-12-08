import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { RatingStars } from '@/components/RatingStars';
import { StateView } from '@/components/StateView';
import { colors, radius, spacing } from '@/constants/theme';
import { useTrip } from '@/hooks/useTrip';
import { formatDate } from '@/utils/format';

export default function TripDetailsScreen() {
  // The ID comes from the URL (/trips/<id>), set by the list screen.
  const { id } = useLocalSearchParams<{ id: string }>();
  const { trip, loading, error, retry } = useTrip(id);

  if (loading) {
    return <StateView type="loading" />;
  }

  if (error || !trip) {
    return <StateView type="error" message={error ?? 'Trip not found.'} onRetry={retry} />;
  }

  return (
    <ScrollView style={styles.background} contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
      {trip.photo ? <Image source={{ uri: trip.photo }} style={styles.photo} /> : null}

      <View style={styles.titleRow}>
        <Text style={styles.title}>{trip.title}</Text>
        {trip.favourite ? <Ionicons name="heart" size={24} color={colors.danger} /> : null}
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="location-outline" size={18} color={colors.primary} />
        <Text style={styles.infoText}>{trip.location}</Text>
      </View>
      <View style={styles.infoRow}>
        <Ionicons name="calendar-outline" size={18} color={colors.primary} />
        <Text style={styles.infoText}>{formatDate(trip.date)}</Text>
      </View>
      <RatingStars rating={trip.rating} size={22} />

      <Text style={styles.description}>{trip.description}</Text>

      <View style={styles.actions}>
        <PrimaryButton title="Edit" onPress={() => router.push(`/trips/${trip.id}/edit`)} />
        {trip.coords ? (
          <PrimaryButton title="Show on map" variant="outline" onPress={() => router.push(`/trips/${trip.id}/map`)} />
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  photo: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1, fontSize: 26, fontWeight: '800', color: colors.text },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  infoText: { fontSize: 16, color: colors.text },
  description: { fontSize: 16, lineHeight: 24, color: colors.text, marginTop: spacing.sm },
  actions: { gap: spacing.md, marginTop: spacing.md },
});
