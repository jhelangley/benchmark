import { useMemo, useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";
import ScreenHeader from "@/components/screen-header";
import Toggle from "@/components/Search/toggle";
import { mockBenches } from "../../../data/mock-benches";
import { filterBenches, sortBenches, type SortKey } from "@/lib/filter-benches";
import { defaultFilters, type Filters } from "@/types/bench";

export default function SearchScreen() {
  const t = useTheme();
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [sortKey] = useState<SortKey>("distance");

  const results = useMemo(
    () => sortBenches(filterBenches(mockBenches, filters), sortKey),
    [filters, sortKey]
  );

  const toggleLight = (value: "sun" | "shade") =>
    setFilters((f) => ({ ...f, light: f.light === value ? "any" : value }));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <ScreenHeader title="Benchmark" />
      <View style={styles.chips}>
        <Toggle label="Sun" selected={filters.light === "sun"} onPress={() => toggleLight("sun")} />
        <Toggle label="Shade" selected={filters.light === "shade"} onPress={() => toggleLight("shade")} />
      </View>

      <FlatList
        data={results}
        keyExtractor={(bench) => bench.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Text style={{ color: t.text }}>{item.name} · {item.distanceMetres} m</Text> // swap for <BenchCard />
        )}
        ListEmptyComponent={
          <Text style={{ color: t.mutedText }}>No benches match. Try removing a filter.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  chips: { flexDirection: "row", gap: 12, padding: 16 },
  list: { padding: 16, gap: 12 },
});