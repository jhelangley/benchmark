import { Text, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/use-theme";

type Props = {
    title: string,
}

export default function SectionHeading({title }: Props) {
    const t = useTheme()
    return (
        <Text accessibilityRole="header" style={[styles.heading, { color: t.text }]}>
            {title}
        </Text>
    )
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 20,
    marginTop: 8,
  },
});