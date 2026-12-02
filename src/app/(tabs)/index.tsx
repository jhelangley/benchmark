import { View, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";
// safe view area keeps the screen content below the status bar
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "@/components/button";
import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";
import Searchbar from "@/components/Home/search-bar";
import Map from "@/components/map/Map";

const Placeholderimage = require("../../../assets/images/map.jpg");

export default function Index() {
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
            <Map />
          </View>
        </View>

        <View style={styles.footerContainer}>
          <Button
            theme="primary"
            label="Choose a photo"
            onPress={() => alert("You pressed a button")}
          />
          <Button
            label="Use this photo"
            onPress={() => alert("You pressed a button")}
          />
        </View>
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
  footerContainer: { alignItems: "center", gap: 12 },
});
