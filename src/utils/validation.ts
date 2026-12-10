// Each validator returns an error message, or null when the value is valid.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  if (!email.trim()) return 'Email is required';
  if (!EMAIL_PATTERN.test(email.trim())) return 'Enter a valid email address';
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

export function validateConfirmPassword(password: string, confirm: string): string | null {
  if (!confirm) return 'Please confirm your password';
  if (password !== confirm) return 'Passwords do not match';
  return null;
}

export function hasErrors(errors: Record<string, string | null | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}

export const TRIP_LIMITS = {
  titleMin: 3,
  titleMax: 60,
  locationMax: 100,
  descriptionMin: 10,
  descriptionMax: 1000,
};

export function validateTitle(title: string): string | null {
  const value = title.trim();
  if (!value) return 'Title is required';
  if (value.length < TRIP_LIMITS.titleMin) return `Title must be at least ${TRIP_LIMITS.titleMin} characters`;
  if (value.length > TRIP_LIMITS.titleMax) return `Title must be at most ${TRIP_LIMITS.titleMax} characters`;
  return null;
}

export function validateLocation(location: string): string | null {
  const value = location.trim();
  if (!value) return 'Location is required';
  if (value.length > TRIP_LIMITS.locationMax) return `Location must be at most ${TRIP_LIMITS.locationMax} characters`;
  return null;
}

export function validateDescription(description: string): string | null {
  const value = description.trim();
  if (!value) return 'Description is required';
  if (value.length < TRIP_LIMITS.descriptionMin) {
    return `Description must be at least ${TRIP_LIMITS.descriptionMin} characters`;
  }
  if (value.length > TRIP_LIMITS.descriptionMax) {
    return `Description must be at most ${TRIP_LIMITS.descriptionMax} characters`;
  }
  return null;
}

export function validateTripDate(date: Date): string | null {
  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);
  if (date.getTime() > endOfToday.getTime()) return 'Trip date cannot be in the future';
  return null;
}
