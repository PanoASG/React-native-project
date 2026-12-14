import { router, useLocalSearchParams } from 'expo-router';

import { StateView } from '@/components/StateView';
import { TripForm } from '@/components/TripForm';
import { useTrip } from '@/hooks/useTrip';
import { updateTrip } from '@/services/trips';
import type { TripInput } from '@/types/trip';

export default function EditTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { trip, loading, error, retry } = useTrip(id);

  if (loading) {
    return <StateView type="loading" />;
  }

  if (error || !trip) {
    return <StateView type="error" message={error ?? 'Trip not found.'} onRetry={retry} />;
  }

  const handleUpdate = async (values: TripInput) => {
    await updateTrip(trip.id, values);
    // The details screen reloads the trip when it comes back into focus.
    router.back();
  };

  return (
    <TripForm
      submitLabel="Save Changes"
      initialValues={{
        title: trip.title,
        location: trip.location,
        description: trip.description,
        date: trip.date,
        // Keep the rating inside the slider's 1-5 range, even for older or hand-made trips.
        rating: Math.min(5, Math.max(1, Math.round(trip.rating))),
        favourite: trip.favourite,
        photo: trip.photo,
        coords: trip.coords,
      }}
      onSubmit={handleUpdate}
    />
  );
}
