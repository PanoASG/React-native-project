import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  Timestamp,
  where,
  type DocumentData,
  type DocumentSnapshot,
} from 'firebase/firestore';

import { db } from '@/config/firebase';
import type { Coordinates, Trip } from '@/types/trip';
import { TripNotFoundError } from '@/utils/dataErrors';

const tripsCollection = collection(db, 'trips');

function toDate(value: unknown): Date {
  if (value instanceof Timestamp) return value.toDate();
  if (typeof value === 'string' || typeof value === 'number') return new Date(value);
  return new Date(0);
}

function toCoords(value: unknown): Coordinates | null {
  if (value && typeof value === 'object' && 'latitude' in value && 'longitude' in value) {
    const { latitude, longitude } = value as Coordinates;
    if (typeof latitude === 'number' && typeof longitude === 'number') {
      return { latitude, longitude };
    }
  }
  return null;
}

// Converts a Firestore document into a Trip, with safe defaults for missing fields.
function toTrip(snapshot: DocumentSnapshot<DocumentData>): Trip {
  const data = snapshot.data() ?? {};
  return {
    id: snapshot.id,
    userId: String(data.userId ?? ''),
    title: String(data.title ?? 'Untitled trip'),
    location: String(data.location ?? ''),
    description: String(data.description ?? ''),
    date: toDate(data.date),
    rating: typeof data.rating === 'number' ? data.rating : 0,
    favourite: data.favourite === true,
    photo: typeof data.photo === 'string' ? data.photo : null,
    coords: toCoords(data.coords),
    createdAt: toDate(data.createdAt),
  };
}

// Returns the user's trips, newest trip date first.
// The security rules only allow this query because it filters by the user's own ID.
export async function getUserTrips(userId: string): Promise<Trip[]> {
  const snapshot = await getDocs(query(tripsCollection, where('userId', '==', userId)));
  return snapshot.docs.map(toTrip).sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function getTrip(id: string): Promise<Trip> {
  const snapshot = await getDoc(doc(db, 'trips', id));
  if (!snapshot.exists()) {
    throw new TripNotFoundError();
  }
  return toTrip(snapshot);
}
