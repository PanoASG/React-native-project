import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';

export default function LoginScreen() {
  const { signIn } = useAuth();

  return (
    <Placeholder title="Trippy" subtitle="Log in to see your trips.">
      <PrimaryButton title="Log In (demo)" onPress={() => signIn('demo@trippy.app')} />
      <Link href="/register" style={styles.link}>
        <Text>No account yet? Register</Text>
      </Link>
    </Placeholder>
  );
}

const styles = StyleSheet.create({
  link: { color: colors.primary, textAlign: 'center', fontWeight: '600' },
});
