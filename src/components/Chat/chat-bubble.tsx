import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/use-theme";

type Props = {
    text: string;
    from: "bot" | "user";
}
export default function({text, from}: Props) {
    const t = useTheme()
    let isBot = false;
    if (from === "bot") {
        isBot = true
    }

    return (
        <View
            accessible
            accessibilityLabel={`${isBot ? "Benchy says" : "You said"}: ${text}`}
            style={[styles.bubble, isBot ? styles.bot : styles.user, {backgroundColor: isBot ? t.fill : t.surface, borderColor: t.border}]}
        >
            <Text style={[styles.text, { color: t.text}]}>{text}</Text>
        </View>
    )

}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "85%",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  bot: { alignSelf: "flex-start" },
  user: { alignSelf: "flex-end" },
  text: { fontSize: 16 },
});