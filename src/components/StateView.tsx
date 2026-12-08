import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, spacing } from '@/constants/theme';

type Props =
  | { type: 'loading' }
  | { type: 'error'; message: string; onRetry: () => void }
  | { type: 'empty'; title: string; message: string; actionTitle?: string; onAction?: () => void };

// Full-screen loading, error and empty states shared by the data screens.
export function StateView(props: Props) {
  if (props.type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (props.type === 'error') {
    return (
      <View style={styles.container}>
        <Ionicons name="cloud-offline-outline" size={48} color={colors.danger} />
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>{props.message}</Text>
        <PrimaryButton title="Try again" variant="outline" onPress={props.onRetry} style={styles.button} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Ionicons name="airplane-outline" size={48} color={colors.primary} />
      <Text style={styles.title}>{props.title}</Text>
      <Text style={styles.message}>{props.message}</Text>
      {props.actionTitle && props.onAction ? (
        <PrimaryButton title={props.actionTitle} onPress={props.onAction} style={styles.button} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, textAlign: 'center' },
  message: { fontSize: 15, color: colors.textMuted, textAlign: 'center' },
  button: { marginTop: spacing.md, alignSelf: 'stretch' },
});
