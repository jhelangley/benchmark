import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  Linking,
  Platform,
  Alert,
} from "react-native";
import {
  getSunlightPredictions,
  getSunlightStatus,
} from "@/services/sunLookup";
import ShadePrediction from "./ShadePrediction";
import MapView, { Marker } from "react-native-maps";
import MenuButton from "@/components/Profile/menu-button";
import SectionHeading from "@/components/Profile/section-heading";
import { useTheme } from "@/hooks/use-theme";
import { getRealtimeShade } from "@/services/getRealtimeShade";
import { useState } from "react";
import { useSaved } from "@/context/saved-context";
import { router, useRouter } from "expo-router";

async function openUrl(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Could not open maps. Try again.");
  }
}

export default function BenchCard({ bench, time }) {
  
  const t = useTheme()
  const router = useRouter()
  const { isSaved, toggleSaved } = useSaved()
  const saved = isSaved(bench.properties["@id"])
  const sunlightStatus = getSunlightStatus(bench.properties["@id"], time);
  const longitude = bench.geometry.coordinates[0];
  const latitude = bench.geometry.coordinates[1];

  const [realtimeShade, setRealtimeShade] = useState("unknown");

  const fetchRealtimeShade = async () => {
    try {
      const status = await getRealtimeShade(longitude, latitude);
      setRealtimeShade(status);
    } catch (error) {
      console.error(error);
      Alert.alert("Could not retrieve real-time shade status.");
    }
  };

  const openApple = () =>
    openUrl(`http://maps.apple.com/?daddr=${latitude},${longitude}&dirflg=w`);

  const openGoogle = () =>
    openUrl(
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=walking`,
    );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.0007,
          longitudeDelta: 0.0007,
        }}
        mapType="mutedStandard"
        showsPointsOfInterests={false}
        showsBuildings={false}
        scrollEnabled={false}
        zoomEnabled={false}
        rotateEnabled={false}
        pitchEnabled={false}
      >
        <Marker coordinate={{ latitude, longitude }} />
      </MapView>

      {/* <Text style={[styles.text, { color: t.text }]}>Longitude: {longitude}</Text>
      <Text style={[styles.text, { color: t.text}]}>Latitude: {latitude}</Text> */}

      <ShadePrediction benchId={bench.properties["@id"]} time={time} />
      {sunlightStatus === "unknown" ? (
        <Text style={[styles.text, { color: t.text }]}>
          Shade data not available for this bench.
        </Text>
      ) : (
        <Text style={[styles.text, { color: t.text }]}>
          This bench is likely to be{" "}
          <Text style={{ fontWeight: "bold" }}>
            {sunlightStatus === "sunny" ? "in the sun" : "in the shade"}
          </Text>{" "}
          at this time of day.
        </Text>
      )}
      {realtimeShade === "unknown" ? (
        <Button
          onPress={fetchRealtimeShade}
          title="Get real-time shade status"
        />
      ) : (
        <Text style={[styles.text, { color: t.text }]}>
          {realtimeShade === "night" ? (
            "It's currently night time at this bench."
          ) : (
            <Text>
              This bench is currently{" "}
              <Text style={{ fontWeight: "bold" }}>
                {realtimeShade === "sunny" ? "in the sun" : "in the shade"}
              </Text>
              {"."}
            </Text>
          )}
        </Text>
      )}
      <Text style={[styles.text, { color: t.text }]}>
        This bench{" "}
        <Text style={{ fontWeight: "bold" }}>
          {bench.properties.backrest === "yes" ? "does" : "does not"}
        </Text>{" "}
        have a backrest.
      </Text>
      <Text style={[styles.text, { color: t.text }]}>Get directions:</Text>

      <View style={styles.buttons}>
        {Platform.OS === "ios" && (
          <MenuButton
            label="Use Apple Maps"
            icon="map-outline"
            onPress={openApple}
          />
        )}
        <MenuButton
          label="Use Google Maps"
          icon="navigate-outline"
          onPress={openGoogle}
        />
        <MenuButton 
          label={saved ? "Saved" : "Save this bench"}
          icon={saved ? "star" : "star-outline"}
          onPress={() => toggleSaved(bench)}
        />
        <MenuButton 
          label="Focus"
          icon="timer-outline"
          onPress={() => router.push("/focus")}
          />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, padding: 16 },
  map: {
    width: "100%",
    height: 240,
    borderRadius: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },
  buttons: {
    gap: 12,
  },
});
