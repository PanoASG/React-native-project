import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Alert, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, radius, spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useTrips } from '@/hooks/useTrips';
import { formatDate } from '@/utils/format';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { trips, loading, refreshing, error, refresh } = useTrips();
  const [signingOut, setSigningOut] = useState(false);

  const favourites = trips.filter((trip) => trip.favourite).length;
  const places = new Set(trips.map((trip) => trip.location.trim().toLowerCase()).filter(Boolean)).size;
  const memberSince = user?.metadata.creationTime ? formatDate(new Date(user.metadata.creationTime)) : null;

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      // The auth listener sets user to null, which sends the app back to the login screen.
      await signOut();
    } catch {
      Alert.alert('Log out failed', 'Please try again.');
      setSigningOut(false);
    }
  };

  return (
    <ScrollView
      style={styles.background}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={colors.white} />
        </View>
        <Text style={styles.email}>{user?.email}</Text>
        {memberSince ? <Text style={styles.muted}>Member since {memberSince}</Text> : null}
      </View>

      <View style={styles.stats}>
        <Stat icon="airplane-outline" label="Trips" value={loading ? '-' : trips.length} />
        <Stat icon="heart-outline" label="Favourites" value={loading ? '-' : favourites} />
        <Stat icon="location-outline" label="Places" value={loading ? '-' : places} />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton title="Log Out" variant="danger" onPress={handleSignOut} loading={signingOut} />
    </ScrollView>
  );
}

function Stat({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: number | string }) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} size={22} color={colors.primary} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.muted}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  header: { alignItems: 'center', gap: spacing.xs, marginTop: spacing.md },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  email: { fontSize: 18, fontWeight: '700', color: colors.text },
  muted: { fontSize: 13, color: colors.textMuted },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  statValue: { fontSize: 22, fontWeight: '800', color: colors.text },
  error: { color: colors.danger, textAlign: 'center' },
});
