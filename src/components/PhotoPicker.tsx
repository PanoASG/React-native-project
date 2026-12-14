import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { pickTripPhoto } from '@/services/media';
import { showActionError } from '@/utils/alerts';

type Props = {
  value: string | null;
  onChange: (photo: string | null) => void;
};

export function PhotoPicker({ value, onChange }: Props) {
  const [busy, setBusy] = useState(false);

  const pick = async (source: 'camera' | 'library') => {
    setBusy(true);
    try {
      const photo = await pickTripPhoto(source);
      if (photo) onChange(photo);
    } catch (error) {
      showActionError('Could not add photo', error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Photo</Text>

      <View style={styles.preview}>
        {busy ? (
          <ActivityIndicator color={colors.primary} />
        ) : value ? (
          <Image source={{ uri: value }} style={styles.image} />
        ) : (
          <>
            <Ionicons name="image-outline" size={36} color={colors.textMuted} />
            <Text style={styles.hint}>No photo yet</Text>
          </>
        )}
      </View>

      <View style={styles.buttons}>
        <ActionButton icon="camera-outline" label="Camera" onPress={() => pick('camera')} disabled={busy} />
        <ActionButton icon="images-outline" label="Gallery" onPress={() => pick('library')} disabled={busy} />
        {value ? <ActionButton icon="trash-outline" label="Remove" onPress={() => onChange(null)} disabled={busy} danger /> : null}
      </View>
    </View>
  );
}

type ActionButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  danger?: boolean;
};

function ActionButton({ icon, label, onPress, disabled, danger }: ActionButtonProps) {
  const color = danger ? colors.danger : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.actionButton, { borderColor: color }, (pressed || disabled) && styles.dimmed]}
    >
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[styles.actionText, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  preview: {
    aspectRatio: 4 / 3,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    gap: spacing.xs,
  },
  image: { width: '100%', height: '100%' },
  hint: { color: colors.textMuted },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
  },
  actionText: { fontWeight: '600' },
  dimmed: { opacity: 0.6 },
});
