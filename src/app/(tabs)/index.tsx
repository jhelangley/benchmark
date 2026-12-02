import { Platform, Text, View, StyleSheet, ScrollView } from "react-native";
// safe view area keeps the screen content below the status bar
import { SafeAreaView } from "react-native-safe-area-context";
import ImageViewer from "@/components/image-viewer";
import Button from "@/components/button";
import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";
import Map from "@/components/map/Map";

const Placeholderimage = require("../../../assets/images/App-Logo.jpg");

export default function Index() {
  const t = useTheme();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: t.background }]}>
      <Screenheader title="Benchmark" />
      <ScrollView>
        <View style={styles.imageContainer}>
          <ImageViewer imgSource={Placeholderimage} />
        </View>
        <View style={styles.mapContainer}>
          <Map />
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
  container: {
    flex: 1,
    alignItems: "center",
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({ web: 96, default: 20 }),
  },
  mapContainer: {
    height: 400,
    width: "100%",
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
});
