import { useLocalSearchParams } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';

export default function EditTripScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <Placeholder title="Edit Trip" subtitle={`Editing trip ${id}`} />;
}
