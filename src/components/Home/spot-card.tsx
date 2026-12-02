import { Pressable, Text, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { type ImageProps } from "expo-image";
import { useTheme } from "@/hooks/use-theme";
import MapPreview from "./map-preview";

type Props = {
    name: string,
    distance: number,
    image?: ImageProps["source"],
    onPress?: () => void,
    style?: StyleProp<ViewStyle> /* Added so the card styling can be 
                                 overwritten to be displayed vertical 
                                 instead of horizontal */
}

export default function SpotCard({name, distance, image, onPress, style}: Props) {
    const t = useTheme()

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`${name}, ${distance}`}
            style={({ pressed }) => [
                styles.card, {backgroundColor: t.surface, borderColor: t.border},
                style,
                pressed && styles.pressed,
            ]}>
                <Text
                    numberOfLines={1}
                    style={[styles.name, { color: t.text }]}>{name}
                </Text>
                <MapPreview source={image} height={110} />
                <View style={styles.footer}>
                    <Text style={[styles.distance, {color: t.mutedText}]}>You are {distance}m away.</Text>
                    <Ionicons name="arrow-forward" size={20} color={t.text} />
                </View>
        </Pressable>
    )
}


const styles = StyleSheet.create({
  card: {
    width: 240,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  pressed: { opacity: 0.6 },
  name: { fontSize: 16, fontWeight: "600" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  distance: { fontSize: 13, flex: 1 },
});
