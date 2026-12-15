import { FirebaseError } from 'firebase/app';

import { TimeoutError } from '@/utils/timeout';

// Turns Firestore errors into messages a user can understand.
export function getDataErrorMessage(error: unknown): string {
  if (error instanceof TripNotFoundError) {
    return error.message;
  }
  if (error instanceof TimeoutError) {
    return 'Could not reach the server. Check your connection and try again.';
  }
  if (!(error instanceof FirebaseError)) {
    return 'Something went wrong. Please try again.';
  }

  switch (error.code) {
    case 'permission-denied':
      return 'You do not have access to this data.';
    case 'unavailable':
    case 'deadline-exceeded':
      return 'Could not reach the server. Check your connection and try again.';
    case 'not-found':
      return 'This trip no longer exists.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export class TripNotFoundError extends Error {
  constructor() {
    super('This trip no longer exists.');
    this.name = 'TripNotFoundError';
  }
}
