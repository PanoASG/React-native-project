import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  type DocumentData,
  type DocumentSnapshot,
} from 'firebase/firestore';

import { db } from '@/config/firebase';
import type { Coordinates, Trip, TripInput } from '@/types/trip';
import { TripNotFoundError } from '@/utils/dataErrors';
import { withTimeout } from '@/utils/timeout';

const REQUEST_TIMEOUT = 15_000;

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
  const snapshot = await withTimeout(getDocs(query(tripsCollection, where('userId', '==', userId))), REQUEST_TIMEOUT);
  return snapshot.docs.map(toTrip).sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function getTrip(id: string): Promise<Trip> {
  const snapshot = await withTimeout(getDoc(doc(db, 'trips', id)), REQUEST_TIMEOUT);
  if (!snapshot.exists()) {
    throw new TripNotFoundError();
  }
  return toTrip(snapshot);
}

// Converts form values into the shape stored in Firestore.
function toFirestoreData(input: TripInput) {
  return {
    title: input.title.trim(),
    location: input.location.trim(),
    description: input.description.trim(),
    date: Timestamp.fromDate(input.date),
    rating: input.rating,
    favourite: input.favourite,
    photo: input.photo,
    coords: input.coords,
  };
}

// Creates a trip owned by the given user and returns its new ID.
export async function createTrip(userId: string, input: TripInput): Promise<string> {
  const ref = await addDoc(tripsCollection, {
    ...toFirestoreData(input),
    userId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

// userId and createdAt are left untouched, so a trip always stays with its owner.
export async function updateTrip(id: string, input: TripInput): Promise<void> {
  await updateDoc(doc(db, 'trips', id), toFirestoreData(input));
}

export async function deleteTrip(id: string): Promise<void> {
  await deleteDoc(doc(db, 'trips', id));
}
