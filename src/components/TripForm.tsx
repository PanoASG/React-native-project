import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { DatePickerField } from '@/components/DatePickerField';
import { FormField } from '@/components/FormField';
import { KeyboardScreen } from '@/components/KeyboardScreen';
import { LocationTagger } from '@/components/LocationTagger';
import { PhotoPicker } from '@/components/PhotoPicker';
import { PrimaryButton } from '@/components/PrimaryButton';
import { RatingSlider } from '@/components/RatingSlider';
import { SwitchField } from '@/components/SwitchField';
import { colors, spacing } from '@/constants/theme';
import type { TripInput } from '@/types/trip';
import { getDataErrorMessage } from '@/utils/dataErrors';
import {
  hasErrors,
  TRIP_LIMITS,
  validateDescription,
  validateLocation,
  validateTitle,
  validateTripDate,
} from '@/utils/validation';

type Errors = Partial<Record<keyof TripInput, string | null>>;

type Props = {
  initialValues?: TripInput;
  submitLabel: string;
  onSubmit: (values: TripInput) => Promise<void>;
};

export const emptyTrip = (): TripInput => ({
  title: '',
  location: '',
  description: '',
  date: new Date(),
  rating: 3,
  favourite: false,
  photo: null,
  coords: null,
});

function validate(values: TripInput): Errors {
  return {
    title: validateTitle(values.title),
    location: validateLocation(values.location),
    description: validateDescription(values.description),
    date: validateTripDate(values.date),
  };
}

// Shared form for adding and editing a trip.
export function TripForm({ initialValues, submitLabel, onSubmit }: Props) {
  const [values, setValues] = useState<TripInput>(initialValues ?? emptyTrip);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Updates one field and clears its error, so the message disappears while the user fixes it.
  const setField = <K extends keyof TripInput>(field: K, value: TripInput[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const handleSubmit = async () => {
    const newErrors = validate(values);
    setErrors(newErrors);
    setSubmitError(null);
    if (hasErrors(newErrors)) return;

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(getDataErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardScreen>
      <PhotoPicker value={values.photo} onChange={(photo) => setField('photo', photo)} />

      <FormField
        label="Title"
        value={values.title}
        onChangeText={(text) => setField('title', text)}
        error={errors.title}
        placeholder="e.g. Weekend in Rome"
        maxLength={TRIP_LIMITS.titleMax}
        returnKeyType="next"
      />

      <FormField
        label="Location"
        value={values.location}
        onChangeText={(text) => setField('location', text)}
        error={errors.location}
        placeholder="e.g. Rome, Italy"
        maxLength={TRIP_LIMITS.locationMax}
        returnKeyType="next"
      />

      <LocationTagger
        coords={values.coords}
        onChange={(coords, placeName) => {
          setField('coords', coords);
          // Fill in the place name from GPS, unless the user already typed one.
          if (placeName && !values.location.trim()) {
            setField('location', placeName);
          }
        }}
      />

      <DatePickerField
        label="Date"
        value={values.date}
        onChange={(date) => setField('date', date)}
        maximumDate={new Date()}
        error={errors.date}
      />

      <RatingSlider label="Rating" value={values.rating} onChange={(rating) => setField('rating', rating)} />

      <SwitchField
        label="Favourite"
        description="Mark this trip as one of your favourites"
        value={values.favourite}
        onChange={(favourite) => setField('favourite', favourite)}
      />

      <FormField
        label="Description"
        value={values.description}
        onChangeText={(text) => setField('description', text)}
        error={errors.description}
        placeholder="What did you see and do?"
        multiline
        maxLength={TRIP_LIMITS.descriptionMax}
        style={styles.multiline}
      />

      {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}

      <PrimaryButton title={submitLabel} onPress={handleSubmit} loading={submitting} style={styles.submit} />
    </KeyboardScreen>
  );
}

const styles = StyleSheet.create({
  multiline: { minHeight: 120, textAlignVertical: 'top' },
  submitError: { color: colors.danger, textAlign: 'center' },
  submit: { marginTop: spacing.sm, marginBottom: spacing.lg },
});
