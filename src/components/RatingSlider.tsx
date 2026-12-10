import Slider from '@react-native-community/slider';
import { StyleSheet, Text, View } from 'react-native';

import { RatingStars } from '@/components/RatingStars';
import { colors, spacing } from '@/constants/theme';

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export function RatingSlider({ label, value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <RatingStars rating={value} size={18} />
      </View>
      <Slider
        value={value}
        minimumValue={1}
        maximumValue={5}
        step={1}
        onValueChange={(newValue) => onChange(Math.round(newValue))}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
        accessibilityLabel={`${label}: ${value} out of 5`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
});
