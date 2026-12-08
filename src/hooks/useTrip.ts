import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getTrip } from '@/services/trips';
import type { Trip } from '@/types/trip';
import { getDataErrorMessage } from '@/utils/dataErrors';

// Loads one trip by ID, and reloads it when the screen comes back into focus (e.g. after editing).
export function useTrip(id: string | undefined) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      setTrip(await getTrip(id));
      setError(null);
    } catch (err) {
      setError(getDataErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    load();
  }, [load]);

  return { trip, loading, error, retry };
}
