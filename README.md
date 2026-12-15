# Trippy

A travel diary app built with React Native and Expo. You can save trips with photos, ratings and the place where they happened, and look back at them later.

**APK download:** [Trippy v1.0.0 (.apk)](https://github.com/PanoASG/React-native-project/releases/download/1.0.0/application-4267173b-d007-4d05-840b-10f6b2d5f724.apk)

Also available on the [GitHub release page](https://github.com/PanoASG/React-native-project/releases/tag/1.0.0) and the [Expo build page](https://expo.dev/accounts/stasko/projects/trippy/builds/4267173b-d007-4d05-840b-10f6b2d5f724).

## Tech Stack

- React Native + Expo (SDK 58), TypeScript
- Expo Router for navigation
- Firebase Authentication and Cloud Firestore
- expo-image-picker, expo-image-manipulator, expo-location, react-native-webview (OpenStreetMap)

## Getting Started

Requirements: Node.js 22.13 or newer, and the Expo Go app on your phone (or an Android emulator / iOS simulator).

```bash
git clone https://github.com/PanoASG/React-native-project.git
cd React-native-project
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). If the phone can't connect, try `npx expo start --tunnel`.


---

# Functional Guide

## 1. Project Overview

**Application Name:** Trippy

**Category / Topic:** Travel

**Main Purpose:**
Trippy is a personal travel diary. The user writes down the trips they've been on, adds a photo, a rating and the location, and can mark favourites. Everything is saved to the user's account, so the trips are there on any device after logging in.

## 2. User Access & Permissions

**Guest (not logged in)**
- Can only see the Login and Register screens.
- All other screens are hidden until the user logs in.

**Authenticated User**
- Main tabs: My Trips, Add Trip, Profile
- Details screens: Trip Details, Edit Trip, Trip Location (map)
- Can create, edit and delete their own trips. Users only see their own trips (enforced by Firestore security rules too).

## 3. Authentication & Session Handling

**Authentication Flow**
1. When the app starts, it shows a loading spinner while Firebase checks if there is a saved session.
2. The status is checked with Firebase's `onAuthStateChanged` listener, which returns the saved user or `null`.
3. After a successful login or registration, the listener gets the new user and the app switches to the main tabs automatically.
4. On logout (Profile tab), Firebase clears the session, the user becomes `null` and the app goes back to the Login screen.

**Session Persistence**
- The session is stored on the device with AsyncStorage (Firebase Auth's React Native persistence).
- After restarting the app, Firebase restores the user from storage, so the user is logged in automatically without typing their password again.

## 4. Navigation Structure

**Root Navigation Logic**
The root is a Stack navigator. It uses `Stack.Protected` with the login state as a guard: logged-out users only get the auth screens, logged-in users only get the main app. Internal screens can't be opened without being logged in.

**Main Navigation**
A bottom Tab navigator with 3 tabs: My Trips, Add Trip and Profile.

**Nested Navigation**
- The Tabs are nested inside the root Stack.
- The auth screens (Login, Register) are their own Stack inside the root Stack.
- Trip Details, Edit Trip and Trip Location are dynamic stack screens (`trips/[id]`, `trips/[id]/edit`, `trips/[id]/map`) that open on top of the tabs.

## 5. List → Details Flow

**List Screen (My Trips)**
- Shows the user's trips as cards: photo, title, location, date, rating and a heart if it's a favourite. Newest trips are first.
- The user can pull down to refresh, or tap a card to open it.

**Details Screen**
- Tapping a card navigates to `/trips/[id]`.
- The trip ID is passed as a route parameter. The details screen reads it with `useLocalSearchParams` and loads that trip from Firestore.

## 6. Data Source & Backend

**Backend Type:** Real backend: Firebase (Authentication + Cloud Firestore).

## 7. Data Operations (CRUD)

**Read (GET)**
Trips are loaded from the `trips` collection in Firestore (filtered by the user's ID) on the My Trips list, Trip Details, Edit Trip, map and Profile stats screens.

**Create (POST)**
From the Add Trip tab. The user fills in the form and taps Save Trip. The new trip is saved to Firestore and its details screen opens.

**Update / Delete**
- Both are implemented.
- Update: Edit button on the details screen opens the form with the current values.
- Delete: Delete trip button on the details screen, with a confirmation dialog.
- The screens reload their data when they come back into focus, so after editing the details show the new values, and after deleting the trip disappears from the list.

## 8. Forms & Validation

**Forms Used**
- Login form
- Register form
- Trip form (used for both Add Trip and Edit Trip)

The trip form also uses non-text inputs: a date picker, a rating slider (1–5) and a favourite switch.

**Validation Rules**
- **Email:** required, must be a valid email format
- **Password:** required, at least 6 characters
- **Confirm password:** required, must match the password
- **Title:** required, 3–60 characters
- **Location:** required, max 100 characters
- **Description:** required, 10–1000 characters
- **Date:** can't be in the future

Errors are shown under each field. Forms are wrapped in a KeyboardAvoidingView + ScrollView so the keyboard doesn't cover the inputs.

## 9. Native Device Features

**Used Features:** Camera / Image Picker, Location / Maps

**Usage Description**
- **Camera / Gallery:** in the trip form, the user can take a photo or pick one from the gallery. The photo is resized and compressed, then saved with the trip and shown on the list and details screens.
- **Location:** "Use my current location" in the trip form saves the GPS coordinates of the trip and fills in the place name (e.g. "Rome, Italy").
- **Map:** trips with a location have a "Show on map" button that opens a map with a pin on the trip location. From there the trip can also be opened in the phone's maps app.

## 10. Typical User Flow

1. The user registers (or logs in) and lands on the My Trips tab.
2. They go to Add Trip, take a photo, tap "Use my current location", fill in the rest and save.
3. The new trip opens. They go back to My Trips and see it in the list.
4. Later they open the trip, view it on the map, edit the rating or delete it.
5. They close the app. Next time they open it, they're still logged in.

## 11. Error & Edge Case Handling

- **Authentication errors:** Firebase errors are shown as readable messages, e.g. "Wrong email or password", "An account with this email already exists", "No internet connection".
- **Network / data errors:** if loading fails, an error screen with a "Try again" button is shown. Failed saves or deletes show an error message and the user can retry.
- **Empty / missing data:**
  - No trips: an empty state with an "Add a trip" button.
  - A trip that no longer exists: "This trip no longer exists."
  - A trip without a location: no map button.
- **Permissions:** if camera or location access is denied, the app explains why it's needed and offers a button to open Settings.
