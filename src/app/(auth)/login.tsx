import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '@/components/FormField';
import { KeyboardScreen } from '@/components/KeyboardScreen';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/utils/authErrors';
import { hasErrors, validateEmail, validatePassword } from '@/utils/validation';

type Errors = { email?: string | null; password?: string | null };

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const newErrors: Errors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(newErrors);
    setSubmitError(null);
    if (hasErrors(newErrors)) return;

    setSubmitting(true);
    try {
      // On success the auth listener updates the user and the router switches to the main app.
      await signIn(email, password);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <KeyboardScreen>
      <View style={styles.header}>
        <Text style={styles.title}>Trippy</Text>
        <Text style={styles.subtitle}>Log in to see your trips.</Text>
      </View>

      <FormField
        label="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setErrors((prev) => ({ ...prev, email: null }));
        }}
        error={errors.email}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
      />

      <FormField
        label="Password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setErrors((prev) => ({ ...prev, password: null }));
        }}
        error={errors.password}
        placeholder="Your password"
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        onSubmitEditing={handleSubmit}
      />

      {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}

      <PrimaryButton title="Log In" onPress={handleSubmit} loading={submitting} />

      <Link href="/register" replace style={styles.link}>
        No account yet? Register
      </Link>
    </KeyboardScreen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md },
  title: { fontSize: 32, fontWeight: '800', color: colors.primary },
  subtitle: { marginTop: spacing.xs, fontSize: 15, color: colors.textMuted },
  submitError: { color: colors.danger, textAlign: 'center' },
  link: { color: colors.primary, textAlign: 'center', fontWeight: '600', paddingVertical: spacing.sm },
});
