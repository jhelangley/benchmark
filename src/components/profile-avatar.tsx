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
    return <Image source={source} style={circle} contentFit="cover" />;
  }

  return (
    <View style={[styles.placeholder, circle, { backgroundColor: t.surface }]}>
      <Text style={{ color: t.mutedText }}>Profile Picture</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
});