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

async function openUrl(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Could not open maps. Try again.");
  }
}

export default function BenchCard({ bench, time }) {
  const sunlightStatus = getSunlightStatus(bench.properties["@id"], time);
  const longitude = bench.geometry.coordinates[0];
  const latitude = bench.geometry.coordinates[1];

  const openApple = () =>
    openUrl(`http://maps.apple.com/?daddr=${latitude},${longitude}&dirflg=w`);

  const openGoogle = () =>
    openUrl(
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&travelmode=walking`,
    );

  return (
    <View style={[{gap: 8, padding: 8}]}>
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

      <Text>Longitude: {longitude}</Text>
      <Text>Latitude: {latitude}</Text>

      <ShadePrediction benchId={bench.properties["@id"]} time={time} />
      <Text>
        This bench is likely to be{" "}
        <Text style={{ fontWeight: "bold" }}>
          {sunlightStatus === "sunny" ? "in the sun" : "in the shade"}
        </Text>{" "}
        at this time of day.
      </Text>
      <Text>
        This bench{" "}
        <Text style={{ fontWeight: "bold" }}>
          {bench.properties.backrest === "yes" ? "does" : "does not"}
        </Text>{" "}
        have a backrest.
      </Text>
      <Text>Get directions:</Text>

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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "80%",
    height: 300,
    borderRadius: 12,
  },
  Text: {
    margin: 10,
  },
  buttons: {
    gap: 20,
  },
});
