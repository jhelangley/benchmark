import { View, Text, StyleSheet } from "react-native";
import { Image, type ImageSource } from "expo-image";

type Props = {
    source?: ImageSource,
    size?: number, 
}

export default function ProfileAvatar({ source, size = 140}: Props) {
    const circle = { width: size, height: size, borderRadius: size / 2 }

    if (source) {
        return 
    }

     return (
    <View style={[styles.placeholder, circle]}>
      <Text style={styles.placeholderText}>Profile Picture</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    // backgroundColor: palette.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    // color: palette.mutedText,
  },
});