import { View, Text, StyleSheet } from "react-native";
import { Image, type ImageProps } from "expo-image";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  source?: ImageProps["source"];
  size?: number;
};

export default function ProfileAvatar({ source, size = 140 }: Props) {
  const t = useTheme();
  const circle = { width: size, height: size, borderRadius: size / 2 };

  if (source) {
    return (
      <View style={styles.container}>
        <Image source={source} style={circle} contentFit="cover" />
        <Text style={[styles.name, {color: t.text}]}>Ethan Cox</Text>
      </View>
    )
  }

  return (
    <View style={[styles.placeholder, circle, { backgroundColor: t.surface }]}>
      <Text style={{ color: t.mutedText }}>Profile Picture</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "600",
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
});