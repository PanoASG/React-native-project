import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';
import { formatDate } from '@/utils/format';

type Props = {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  maximumDate?: Date;
  error?: string | null;
};

// iOS shows the native compact picker inline; Android opens the native calendar dialog on tap.
export function DatePickerField({ label, value, onChange, maximumDate, error }: Props) {
  const openAndroidPicker = () => {
    DateTimePickerAndroid.open({
      value,
      mode: 'date',
      maximumDate,
      onValueChange: (_event, date) => onChange(date),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      {Platform.OS === 'ios' ? (
        <View style={styles.iosRow}>
          <DateTimePicker
            value={value}
            mode="date"
            display="compact"
            maximumDate={maximumDate}
            accentColor={colors.primary}
            themeVariant="light"
            onValueChange={(_event, date) => onChange(date)}
          />
        </View>
      ) : (
        <Pressable onPress={openAndroidPicker} style={[styles.androidButton, error ? styles.inputError : null]}>
          <Text style={styles.androidText}>{formatDate(value)}</Text>
          <Ionicons name="calendar-outline" size={20} color={colors.primary} />
        </Pressable>
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  iosRow: { flexDirection: 'row' },
  androidButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
  },
  androidText: { fontSize: 16, color: colors.text },
  inputError: { borderColor: colors.danger },
  error: { fontSize: 13, color: colors.danger },
});
