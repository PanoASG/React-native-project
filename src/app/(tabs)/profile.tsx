import { useState } from 'react';
import { Alert } from 'react-native';

import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      // The auth listener sets user to null, which sends the app back to the login screen.
      await signOut();
    } catch {
      Alert.alert('Log out failed', 'Please try again.');
      setSigningOut(false);
    }
  };

  return (
    <Placeholder title="Profile" subtitle={user?.email ?? undefined}>
      <PrimaryButton title="Log Out" variant="danger" onPress={handleSignOut} loading={signingOut} />
    </Placeholder>
  );
}
