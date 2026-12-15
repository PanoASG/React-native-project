import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';

// Runs `load` once when the screen mounts, and again whenever the screen comes back into focus.
// The mount load does not depend on the focus event, because right after login the first
// screen can appear without receiving one.
export function useLoadOnFocus(load: () => Promise<void>) {
  const inFlight = useRef(false);

  const run = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      await load();
    } finally {
      inFlight.current = false;
    }
  }, [load]);

  useEffect(() => {
    run();
  }, [run]);

  // On first mount this usually fires right after the effect above; `inFlight` skips the duplicate.
  useFocusEffect(
    useCallback(() => {
      run();
    }, [run]),
  );
}
