import { View, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context"; // safe view area keeps the screen content below the status bar

import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";

import SectionHeading from "@/components/Profile/section-heading";
import Searchbar from "@/components/Home/search-bar";
import NativeMap from "@/components/map/NativeMap";


import featuresData from "@/data/TEST_amenity_locations.json"

export default function Index() {
  const [features, setFeatures] = useState(featuresData.features);
  const [time, setTime] = useState(new Date("2026-12-11T13:00:00Z"));


  const t = useTheme();
  const [query, setQuery] = useState("");

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <Screenheader title="Benchmark" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.box}>
          <Searchbar value={query} onChangeText={setQuery} />
          <View style={styles.mapContainer}>
            <NativeMap features={features} time={time} region={null}/>
          </View>
        </View>
        <SectionHeading title="Popular Spots Near You:"/>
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
