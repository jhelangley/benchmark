import { Platform, Text, View, StyleSheet, ScrollView } from "react-native";
// safe view area keeps the screen content below the status bar
import { SafeAreaView } from "react-native-safe-area-context";
import ImageViewer from "@/components/image-viewer";
import Button from "@/components/button";
import Screenheader from "@/components/screen-header";
import { useTheme } from "@/hooks/use-theme";
import Map from "@/components/map/Map";
import NativeMap from "@/components/map/NativeMap";
import { useState } from "react";
import featuresData from "@/data/TEST_amenity_locations.json"
const Placeholderimage = require("../../../assets/images/App-Logo.jpg");

/* 

old logo image code : 

        <View style={styles.imageContainer}>
          <ImageViewer imgSource={Placeholderimage} />
        </View>

*/

export default function Index() {
  const [features, setFeatures] = useState(featuresData.features);
  const [time, setTime] = useState(new Date("2026-12-11T13:00:00Z"));


  const t = useTheme();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: t.background }]}>
      <Screenheader title="Benchmark" />

        
        <View style={styles.mapContainer}>
          <NativeMap features={features} time={time} region={[]}/>
        </View>
        
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  imageContainer: {
   
    
    paddingTop: Platform.select({ web: 96, default: 20 }),
  },
  mapContainer: {
    height: 500,
    width: "100%",
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
});
