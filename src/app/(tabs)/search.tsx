import { useMemo, useState } from "react";
import { FlatList, Text, View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";
import ScreenHeader from "@/components/screen-header";
import Toggle from "@/components/Search/toggle";
import { mockBenches } from "../../../data/mock-benches";
import { filterBenches, sortBenches, type SortKey } from "@/lib/filter-benches";
import { defaultFilters, type Filters } from "@/types/bench";
import Searchbar from "@/components/Home/search-bar";

export default function SearchScreen() {
  const t = useTheme();
  const [query, setQuery] = useState("");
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
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        >
      <ScreenHeader title="Benchmark" />
      <Searchbar value={query} onChangeText={setQuery} />
      {/* <View style={styles.chips}>
        <Toggle label="Sun" selected={filters.light === "sun"} onPress={() => toggleLight("sun")} />
        <Toggle label="Shade" selected={filters.light === "shade"} onPress={() => toggleLight("shade")} />
      </View> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, padding: 16, gap: 16 },
  safe: { flex: 1 },
  chips: { flexDirection: "row", gap: 12, padding: 16 },
  list: { padding: 16, gap: 12 },
});