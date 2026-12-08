import { router } from 'expo-router';
import { FlatList, RefreshControl, StyleSheet } from 'react-native';

import { StateView } from '@/components/StateView';
import { TripCard } from '@/components/TripCard';
import { colors, spacing } from '@/constants/theme';
import { useTrips } from '@/hooks/useTrips';

export default function TripsListScreen() {
  const { trips, loading, refreshing, error, refresh, retry } = useTrips();

  if (loading) {
    return <StateView type="loading" />;
  }

  // Only replace the whole screen with the error when there is nothing to show.
  if (error && trips.length === 0) {
    return <StateView type="error" message={error} onRetry={retry} />;
  }

  return (
    <FlatList
      data={trips}
      keyExtractor={(trip) => trip.id}
      renderItem={({ item }) => (
        // Master-detail: the trip ID is passed to the details screen as a route parameter.
        <TripCard trip={item} onPress={() => router.push(`/trips/${item.id}`)} />
      )}
      contentContainerStyle={trips.length === 0 ? styles.emptyContainer : styles.list}
      style={styles.background}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} colors={[colors.primary]} />
      }
      ListEmptyComponent={
        <StateView
          type="empty"
          title="No trips yet"
          message="Add your first trip and it will show up here."
          actionTitle="Add a trip"
          onAction={() => router.push('/add')}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.background },
  list: { padding: spacing.md, gap: spacing.md },
  emptyContainer: { flexGrow: 1 },
});
