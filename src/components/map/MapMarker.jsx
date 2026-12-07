import { Marker } from "react-native-maps";
import { View, StyleSheet, Alert } from "react-native";
import BenchIcon from "./icons/BenchIcon";
import CafeIcon from "./icons/CafeIcon";
import ToiletIcon from "./icons/ToiletIcon";
import WaterIcon from "./icons/WaterIcon";
import { getSunlightStatus } from "@/services/sunLookup";
import { rememberBench } from "@/lib/bench-store";
import { router } from "expo-router";

const markerZIndex = {
  bench: 1000,
  cafe: 700,
  toilets: 900,
  drinking_water: 800,
};

export default function MapMarker({ feature, time }) {
  const getIcon = (amenityType, benchId) => {
    switch (amenityType) {
      case "bench": {
        const status = getSunlightStatus(benchId, time);
        let colour = "#a3a3a3";
        if (status === "sunny") colour = "#f59e0b";
        if (status === "shaded") colour = "#64748b";
        return (
          <View style={[styles.bench, { backgroundColor: colour }]}>
            <BenchIcon width="80%" height="80%" />
          </View>
        );
      }

      case "cafe":
        return (
          <View style={[styles.cafe]}>
            <CafeIcon width="80%" height="80%" />
          </View>
        );

      case "toilets":
        return (
          <View style={[styles.toilets]}>
            <ToiletIcon width="80%" height="80%" />
          </View>
        );

      case "drinking_water":
        return (
          <View style={[styles.water]}>
            <WaterIcon width="80%" height="80%" />
          </View>
        );
    }
  };

  const handleOnPress = (type, id) => {
    if (type === "bench") {
      rememberBench(feature);
      router.push({
        pathname: "/bench",
        params: { id, time: time.toISOString() },
      });
      return;
    }
    Alert.alert(`You pressed on ${type} ${id}`);
  };

  return (
    <Marker
      coordinate={{
        latitude: feature.geometry.coordinates[1],
        longitude: feature.geometry.coordinates[0],
      }}
      anchor={{ x: 0.5, y: 0.5 }}
      zIndex={markerZIndex[feature.properties.amenity]}
      onPress={() =>
        handleOnPress(feature.properties.amenity, feature.properties["@id"])
      }
    >
      {getIcon(feature.properties.amenity, feature.properties["@id"])}
    </Marker>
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
  },
  cafe: {
    backgroundColor: "#94613e",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  toilets: {
    backgroundColor: "#526c91",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  water: {
    backgroundColor: "#0284c7",
    width: 18,
    height: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
