import { View, StyleSheet, ScrollView, Button, Alert } from "react-native";
import { useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context"; // safe view area keeps the screen content below the status bar

import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";

import SectionHeading from "@/components/Profile/section-heading";
import Searchbar from "@/components/Home/search-bar";
import NativeMap from "@/components/map/NativeMap";

import featuresData from "@/data/TEST_amenity_locations.json";
import { searchLocation } from "@/services/geocoding";
import { getAmenities } from "@/services/getAmenities";
import type { Region } from "react-native-maps";

export default function Index() {
  const [features, setFeatures] = useState(featuresData.features);
  const [time, setTime] = useState(new Date("2026-12-11T13:00:00Z"));

  const t = useTheme();
  const [query, setQuery] = useState("");
  const [locations, setLocations] = useState([]);
  const [destination, setDestination] = useState <Region | null > (null);
  const [currentRegion, setCurrentRegion] = useState <Region | null > (null);


  const searchArea = async (latitude: number, longitude: number) => {
    const amenities = await getAmenities(latitude, longitude);
    setFeatures(amenities);
  }

  const handleSearch = async () => {
    const results = await searchLocation(query);
    setLocations(results);

    if (results.length > 0) {

      const { latitude, longitude } = results[0]

      setDestination({
        latitude: results[0].latitude,
        longitude: results[0].longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });

      await searchArea(latitude, longitude)      
    }
  };

  const handleSearchThisArea = async () => {
    if (!currentRegion) return;
    await searchArea(currentRegion.latitude, currentRegion.longitude);
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <Screenheader title="Benchmark" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.box}>
          <Searchbar
            value={query}
            onChangeText={setQuery}
            onSubmit={handleSearch}
          />
          <View style={styles.mapContainer}>
            <NativeMap
              features={features}
              time={time}
              destination={destination}
              setCurrentRegion={setCurrentRegion}
            />
            <Button
                    onPress={handleSearchThisArea}
                    title="Search this area"
                  />
          </View>
        </View>
        <SectionHeading title="Popular Spots Near You:" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flexGrow: 1, padding: 16, gap: 16 },
  box: { gap: 16 },
  mapContainer: {
    height: 400,
    width: "100%",
  },
});
