import { useLocalSearchParams } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';

export default function TripMapScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <Placeholder title="Trip Location" subtitle={`Map for trip ${id}`} />;
}
