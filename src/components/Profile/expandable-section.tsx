import { ReactNode, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export default function ExapandableSection({
  title,
  children,
  defaultOpen = false,
}: Props) {
  const t = useTheme();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <View>
      <Pressable
        onPress={() => setOpen((prev) => !prev)}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ expanded: open }}
        style={({ pressed }) => [
          styles.header,
          { backgroundColor: t.surface, borderColor: t.border },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.title, { color: t.text }]}>{title}</Text>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={20} color={t.text} />
      </Pressable>
      {open && (
        <View
          style={[
            styles.body,
            { backgroundColor: t.background, borderColor: t.border },
          ]}
        >
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  pressed: { opacity: 0.6 },
  title: { fontSize: 16 },
  body: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
});
