import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/hooks/use-theme";
import BenchCard from "@/components/BenchCard/BenchCard";
import { getBenchById } from "@/lib/bench-store";

// Bench ids look like "node/123", so they're passed as query params (?id=...)
// rather than a dynamic path segment, which would break on the slash.
export default function BenchDetail() {
  const t = useTheme();
  const { id, time } = useLocalSearchParams<{ id: string; time?: string }>();
  const bench = id ? getBenchById(id) : undefined;

  if (!bench) {
    return (
      <View style={[styles.center, { backgroundColor: t.background }]}>
        <Stack.Screen options={{ title: "Not found" }} />
        <Text style={{ color: t.text }}>We couldn&apos;t find that bench.</Text>
      </View>
    );
  }

  const parsed = time ? new Date(time) : new Date();
  const date = isNaN(parsed.getTime()) ? new Date() : parsed;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: t.background }}
      contentContainerStyle={styles.content}
    >
      <BenchCard bench={bench} time={date} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  content: { padding: 16 },
});
