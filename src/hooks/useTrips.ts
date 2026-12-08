import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { useAuth } from '@/context/AuthContext';
import { getUserTrips } from '@/services/trips';
import type { Trip } from '@/types/trip';
import { getDataErrorMessage } from '@/utils/dataErrors';

// Loads the logged-in user's trips and reloads them every time the screen comes into focus,
// so changes made on other screens show up when the user comes back.
export function useTrips() {
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    try {
      const result = await getUserTrips(user.uid);
      setTrips(result);
      setError(null);
    } catch (err) {
      setError(getDataErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  // Pull-to-refresh: shows the spinner at the top of the list while reloading.
  const refresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, [load]);

  // Retry after an error: shows the full-screen spinner again.
  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    load();
  }, [load]);

  return { trips, loading, refreshing, error, refresh, retry };
}
