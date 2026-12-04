import { View, Text, StyleSheet } from "react-native";
import { Image, type ImageProps } from "expo-image";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  source?: ImageProps["source"];
  height?: number;
  rounded?: number;
};


// this component very similar to the profile avatar.
export default function MapPreview({ source, height = 200, rounded = 12 }: Props) {
  const t = useTheme();
  const box = { height, borderRadius: rounded };

  if (source) {
    return <Image source={source} style={[styles.full, box]} contentFit="cover" alt="Map preview" />;
  }

  return (
    <View style={[styles.full, styles.empty, box, { backgroundColor: t.surface }]}>
      <Text style={{ color: t.mutedText }}>Map image</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  full: { width: "100%" },
  empty: { alignItems: "center", justifyContent: "center" },
});