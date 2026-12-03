import {
  Alert,
  Linking,
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/hooks/use-theme";
import SectionHeading from "@/components/Profile/section-heading";
import MenuButton from "@/components/Profile/menu-button";
import { getSpotById } from "@/data/mock-spots";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";
import MapPreview from "@/components/Home/map-preview";

// The async handles opening external apps in the device.
// Linking.openUrl(url) opens the inputed app or web page.
async function openUrl(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Could not open maps. Try again.");
  }
}

export default function SpotDetail() {
  const t = useTheme();
  // useLocalSearchParams is an Expo hook that returns the parameters for the screen you're on.
  const { id } = useLocalSearchParams<{ id: string }>(); // Destructures the id and pulls out the value, of type string
  const spot = getSpotById(id);

   if (!spot) {
    return (
      <View style={[styles.center, { backgroundColor: t.background }]}>
        <Stack.Screen options={{ headerShown: true, title: "Not found" }} />
        <Text style={{ color: t.text }}>We couldn't find that spot.</Text>
      </View>
    );
  }

  const { latitude, longitude } = spot
  const openApple = () =>
    openUrl(`http://maps.apple.com/?daddr=${latitude},${longitude}&dirflg=w`);
  const openGoogle = () =>
    openUrl(
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=walking`,
    );

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: t.background }}
      contentContainerStyle={styles.content}
    >
      <Stack.Screen
        options={{
          headerShown: true,
          title: spot.name,
          headerStyle: { backgroundColor: t.surface },
          headerTintColor: t.text,
          headerTitleStyle: { color: t.text },
          headerBackTitle: "Back"
        }}
      />

      <View style={styles.row}>
        <View style={styles.map}>
            <MapPreview source={spot.image} height={180} />
        </View>
        <View style={styles.amenities}>
            <Text style={[styles.amenitiesTitle, { color: t.text }]}>Amenities:</Text>
          {spot.amenities.length === 0 ? (
            <Text style={{ color: t.mutedText }}>None listed</Text>
          ) : (
            spot.amenities.map((item) => (
              <Text key={item} style={{ color: t.text }}>• {item}</Text>
            ))
          )}
        </View>
      </View>

      <Text style={{ color: t.mutedText }}>{spot.distanceMetres} m from you</Text>
      <SectionHeading title="Navigate to your bench:" />
      <View style={styles.buttons}>
        {Platform.OS === "ios" && (
            <MenuButton label="Use Apple Maps" icon="map-outline" onPress={openApple} />
        )}
        <MenuButton label="Use Google Maps" icon="navigate-outline" onPress={openGoogle} />
        <MenuButton label="Start Focus" icon="timer-outline" onPress={() => console.log("Start focus for", spot.id)} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  content: { padding: 16, gap: 16 },
  row: { flexDirection: "row", gap: 16 },
  map: { flex: 3 },
  amenities: { flex: 2, gap: 4 },
  amenitiesTitle: { fontSize: 16, fontWeight: "600" },
  buttons: { gap: 20 },
});
