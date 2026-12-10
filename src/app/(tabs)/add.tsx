import { router } from 'expo-router';
import { useState } from 'react';

import { TripForm } from '@/components/TripForm';
import { useAuth } from '@/context/AuthContext';
import { createTrip } from '@/services/trips';
import type { TripInput } from '@/types/trip';

export default function AddTripScreen() {
  const { user } = useAuth();
  // Changing the key remounts the form, which clears it after a successful save.
  const [formKey, setFormKey] = useState(0);

  const handleCreate = async (values: TripInput) => {
    if (!user) return;
    const id = await createTrip(user.uid, values);
    setFormKey((key) => key + 1);
    router.push(`/trips/${id}`);
  };

  return <TripForm key={formKey} submitLabel="Save Trip" onSubmit={handleCreate} />;
}
