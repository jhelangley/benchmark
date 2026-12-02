import MapView, { Marker } from "react-native-maps";
import benchData from "@/data/TEST_bench_locations.json";
import { View, StyleSheet } from "react-native";
import BenchIcon from "./icons/BenchIcon";
import CafeIcon from "./icons/CafeIcon";
import ToiletIcon from "./icons/ToiletIcon";
import WaterIcon from "./icons/WaterIcon";

const markerZIndex = {
  bench: 1000,
  cafe: 700,
  toilets: 900,
  drinking_water: 800,
};


export default function NativeMap({ time, features }) {
  const getIcon = (amenityType) => {
    switch (amenityType) {
      case "bench":
        return (
          <View style={[styles.marker, styles.bench]}>
            <BenchIcon width="80%" height="80%"/>
          </View>
        );

      case "cafe":
        return (
          <View style={[styles.marker, styles.cafe]}>
            <CafeIcon width='80%' height='80%'/>
          </View>
        );

      case "toilets":
        return (
          <View style={[styles.marker, styles.toilets]}>
            <ToiletIcon width='80%' height='80%'/>
          </View>
        );

      case "drinking_water":
        return (
          <View style={[styles.marker, styles.water]}>
            <WaterIcon width='80%' height='80%'/>
          </View>
        );
    }
  };

  const markers = features.map((feature) => (
    <Marker
      key={feature.properties["@id"]}
      coordinate={{
        latitude: feature.geometry.coordinates[1],
        longitude: feature.geometry.coordinates[0],
      }}
      anchor={{ x: 0.5, y: 0.5 }}
      zIndex={markerZIndex[feature.properties.amenity]}
    >
      <View style={styles.marker}>{getIcon(feature.properties.amenity)}</View>
    </Marker>
  ));

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        // centre coordinates
        latitude: 51.49670801272649,
        longitude: -0.13544795255163966,

        // h/v zoom level
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      showsPointsOfInterests={false}
      mapType="mutedStandard"
      showsBuildings={false}
      showsTraffic={false}
    >
      {markers}
    </MapView>
  );
}

const styles = StyleSheet.create({
  bench: {
    width: 24,
    height: 24,
    borderRadius: 10,
    backgroundColor: "grey",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000
  },
  cafe: {
    backgroundColor: "#94613e",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 400
  },
  toilets: {
    backgroundColor: "#526c91",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 600
  },
  water: {
    backgroundColor: "#0284c7",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 500
  },
});
