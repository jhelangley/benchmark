import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";

type Props = {
    onPress?: () => void,
}

export default function SeeMoreCard({onPress}: Props) {
    const t = useTheme()
   
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel="See more popular spots"
            style={({pressed}) => [styles.card, 
                {backgroundColor: t.fill, borderColor: t.border},
                pressed && styles.pressed]}
            >
            <Text style={{color: t.text, fontSize: 16 }}>See More</Text>
            <Ionicons name="arrow-forward" size={20} color={t.text} />
        </Pressable>
    )
}


const styles = StyleSheet.create({
  card: {
    flex: 1, 
    width: 110,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  pressed: { opacity: 0.6 },
});