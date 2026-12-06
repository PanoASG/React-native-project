import { router, useLocalSearchParams } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Placeholder title="Trip Details" subtitle={`Trip ID: ${id}`}>
      <PrimaryButton title="Edit" onPress={() => router.push(`/trips/${id}/edit`)} />
      <PrimaryButton title="Show on map" variant="outline" onPress={() => router.push(`/trips/${id}/map`)} />
    </Placeholder>
  );
}
