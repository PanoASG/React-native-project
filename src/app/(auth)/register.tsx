import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '@/components/FormField';
import { KeyboardScreen } from '@/components/KeyboardScreen';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/utils/authErrors';
import { hasErrors, validateConfirmPassword, validateEmail, validatePassword } from '@/utils/validation';

type Errors = { email?: string | null; password?: string | null; confirm?: string | null };

export default function RegisterScreen() {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const newErrors: Errors = {
      email: validateEmail(email),
      password: validatePassword(password),
      confirm: validateConfirmPassword(password, confirm),
    };
    setErrors(newErrors);
    setSubmitError(null);
    if (hasErrors(newErrors)) return;

    setSubmitting(true);
    try {
      // Firebase logs the new user in automatically, so the router switches to the main app.
      await register(email, password);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <KeyboardScreen>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Start keeping your travel diary.</Text>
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
        placeholder="At least 6 characters"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />

      <FormField
        label="Confirm password"
        value={confirm}
        onChangeText={(text) => {
          setConfirm(text);
          setErrors((prev) => ({ ...prev, confirm: null }));
        }}
        error={errors.confirm}
        placeholder="Repeat your password"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        onSubmitEditing={handleSubmit}
      />

      {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}

      <PrimaryButton title="Register" onPress={handleSubmit} loading={submitting} />

      <Link href="/login" replace style={styles.link}>
        Already have an account? Log in
      </Link>
    </KeyboardScreen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: colors.primary },
  subtitle: { marginTop: spacing.xs, fontSize: 15, color: colors.textMuted },
  submitError: { color: colors.danger, textAlign: 'center' },
  link: { color: colors.primary, textAlign: 'center', fontWeight: '600', paddingVertical: spacing.sm },
});
