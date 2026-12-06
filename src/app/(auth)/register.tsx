import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Placeholder } from '@/components/Placeholder';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';

export default function RegisterScreen() {
  const { signIn } = useAuth();

  return (
    <Placeholder title="Create Account" subtitle="Start keeping your travel diary.">
      <PrimaryButton title="Register (demo)" onPress={() => signIn('new@trippy.app')} />
      <Link href="/login" style={styles.link}>
        <Text>Already have an account? Log in</Text>
      </Link>
    </Placeholder>
  );
}

const styles = StyleSheet.create({
  link: { color: colors.primary, textAlign: 'center', fontWeight: '600' },
});
