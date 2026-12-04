import { FlatList, View, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context"; // safe view area keeps the screen content below the status bar

import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";

import SectionHeading from "@/components/Profile/section-heading";
import Map from "@/components/map/Map";
import SpotCard from "@/components/Home/spot-card";
import SeeMoreCard from "@/components/Home/see-more-card";
import { mockSpots } from "../../../data/mock-spots";

// useRouter allows for routing in Native files
import { useRouter } from "expo-router";
import Searchbar from "@/components/Home/search-bar";
import NativeMap from "@/components/map/NativeMap";

import featuresData from "../../../data/TEST_amenity_locations.json"

export default function Index() {
  const [features, setFeatures] = useState(featuresData.features);
  const [time, setTime] = useState(new Date("2026-12-11T13:00:00Z"));


  const t = useTheme();
  const [query, setQuery] = useState("");
  const router = useRouter()
  const favSpots = mockSpots.slice(0,3)

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
      <Screenheader title="Benchmark" />
        <View style={styles.box}>
          <Searchbar value={query} onChangeText={setQuery} />
          <View style={styles.mapContainer}>
            <NativeMap features={features} time={time} />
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
              onPress={() => router.push({pathname: "/spot/[id]", params: {id: item.id}})}
            />
          )}
          ListFooterComponent={<SeeMoreCard onPress={() => router.push("/spots")}/>}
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
