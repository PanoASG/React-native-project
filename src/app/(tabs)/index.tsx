import { router } from 'expo-router';

import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function TripsListScreen() {
  return (
    <Placeholder title="My Trips" subtitle="Your trips will show up here.">
      <PrimaryButton title="Open sample trip" variant="outline" onPress={() => router.push('/trips/sample-1')} />
    </Placeholder>
  );
}
