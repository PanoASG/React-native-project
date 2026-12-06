import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <Placeholder title="Profile" subtitle={user?.email}>
      <PrimaryButton title="Log Out" variant="danger" onPress={signOut} />
    </Placeholder>
  );
}
