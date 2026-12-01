import { Platform, Text, View, StyleSheet } from "react-native";
// safe view area keeps the screen content below the status bar
import { SafeAreaView } from "react-native-safe-area-context";
import ImageViewer from "@/components/image-viewer";
import Button from "@/components/button";

const Placeholderimage = require("../../../assets/images/App-Logo.jpg");

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={Placeholderimage} />
      </View>
      <View style={styles.footerContainer}>
        <Button 
          theme="primary"
          label="Choose a photo" 
          onPress={() => alert('You pressed a button')} />
        <Button label="Use this photo" onPress={() => alert('You pressed a button')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({ web: 96, default: 20 }),
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
    },
  
})
