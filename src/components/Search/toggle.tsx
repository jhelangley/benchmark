import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/use-theme";

type Props = {
    label: string,
    selected: boolean,
    onPress: () => void,
}

export default function Toggle({label, selected, onPress}: Props) {
    const t = useTheme()

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{selected}}
            style={({pressed}) => [
                styles.chip,
                {borderColor: t.border, backgroundColor: selected ? t.surface: t.background},
                pressed && styles.pressed
        ]}>
            <Text style={[styles.label, {color: t.text}]}>
                {selected ? "✓ " : ""}{label}
            </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.6 },
  label: { fontSize: 16 },
});