import { View, StyleSheet, ScrollView, Button, FlatList } from "react-native";
import { useEffect, useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context"; // safe view area keeps the screen content below the status bar

import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";

import SectionHeading from "@/components/Profile/section-heading";

import SpotCard from "@/components/Home/spot-card";
import SeeMoreCard from "@/components/Home/see-more-card";
import { mockSpots } from "../../../data/mock-spots";

// useRouter allows for routing in Native files
import { useRouter } from "expo-router";
import Searchbar from "@/components/Home/search-bar";
import NativeMap from "@/components/map/NativeMap";

import { searchLocation } from "@/services/geocoding";
import { getAmenities } from "@/services/getAmenities";
import type { Region } from "react-native-maps";

import * as Location from "expo-location";
import { useSearch } from "@/context/search-context";

import Map from "@/components/map/Map";

type Place = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
};

export default function Index() {
  const {
    features,
    setFeatures,
    setNearbyFeatures,
    time,
    setTime,
    userLocation, setUserLocation,
    setSearchLocation,
  } = useSearch();

  const [timeOverride, setTimeOverride] = useState(false);
  const t = useTheme();
  const [query, setQuery] = useState("");
  const [locations, setLocations] = useState<Place[]>([]);
  const [destination, setDestination] = useState<Region | null>(null);
  const [currentRegion, setCurrentRegion] = useState<Region | null>(null);

  const router = useRouter();
  const favSpots = mockSpots.slice(0, 3);

  const testBench = features.find(
    (feature) => feature.properties.amenity === "bench",
  );

  const searchArea = async (
    latitude: number,
    longitude: number,
    isNearbySearch = false,
  ) => {
    const amenities = await getAmenities(latitude, longitude);
    if (!amenities) return;

    setFeatures(amenities);
    setSearchLocation({ latitude, longitude });

    if (isNearbySearch) {
      setNearbyFeatures(amenities);
    }
  };

  const handleSearch = async () => {
    const results = await searchLocation(query);
    setLocations(results);

    if (results.length > 0) {
      const { latitude, longitude } = results[0];

      setDestination({
        latitude: results[0].latitude,
        longitude: results[0].longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });

      await searchArea(latitude, longitude);
    }
  };

  const handleSearchThisArea = async () => {
    if (!currentRegion) return;
    await searchArea(currentRegion.latitude, currentRegion.longitude);
  };

  const getUserLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;
    setUserLocation({ latitude, longitude });

    setDestination({
      latitude,
      longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });

    await searchArea(latitude, longitude, true);
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (timeOverride !== true) {
      const interval = setInterval(() => {
        setTime(new Date());
      }, 60000);

      return () => clearInterval(interval);
    }
  }, [timeOverride, setTime]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <Screenheader title="Benchmark" />
        <View style={styles.box}>
          <Searchbar
            value={query}
            onChangeText={setQuery}
            onSubmit={handleSearch}
          />
          <View style={styles.mapContainer}>
            <Map
              features={features}
              time={time}
              destination={destination}
              setCurrentRegion={setCurrentRegion}
              userLocation={userLocation}
            />
            <Button onPress={handleSearchThisArea} title="Search this area" />
            <Button
              onPress={() => {
                setTime(new Date("2026-12-11T13:00:00Z"));
                setTimeOverride(true);
              }}
              title="Set time to 1pm, 11/12/26"
            />
            <Button
              onPress={() => {
                setTimeOverride(false);
                setTime(new Date());
              }}
              title="Set time to now"
            />
          </View>
        </View>
        <SectionHeading title="Popular Spots Near You:" />
        <FlatList
          horizontal
          data={favSpots}
          keyExtractor={(spot) => spot.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}
          renderItem={({ item }) => (
            <SpotCard
              name={item.name}
              distance={item.distanceMetres}
              image={item.image}
              onPress={() =>
                router.push({ pathname: "/spot/[id]", params: { id: item.id } })
              }
            />
          )}
          ListFooterComponent={
            <SeeMoreCard onPress={() => router.push("/spots")} />
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flexGrow: 1, padding: 16, gap: 16 },
  row: { gap: 12 },
  box: { gap: 16 },
  mapContainer: {
    height: 400,
    width: "100%",
  },
});