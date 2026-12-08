import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSaved } from "@/context/saved-context";
import { useTheme } from "@/hooks/use-theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RenameBench() {
  const t = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { saved, renameSaved } = useSaved();

  const bench = saved.find((b) => b.properties["@id"] === id);
  const [draft, setDraft] = useState(bench?.customName ?? "");

  if (!bench) {
    return (
      <View style={[styles.screen, { backgroundColor: t.background }]}>
        <Text style={{ color: t.text }}>This bench is no longer saved.</Text>
      </View>
    );
  }

  const [lon, lat] = bench.geometry.coordinates;
  const defaultName = bench.address.split(",")[0] ?? `${lat.toFixed(4)}, ${lon.toFixed(4)}`;

  function handleSave() {
    renameSaved(id, draft);
    router.back();
  }

  function handleReset() {
    renameSaved(id, "");
    router.back();
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background}]}>
      <View style={[styles.screen, { backgroundColor: t.background }]}>
        <Text style={[styles.label, { color: t.text }]}>Bench name</Text>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={defaultName}
          placeholderTextColor={t.mutedText}
          clearButtonMode="while-editing"
          autoCapitalize="sentences"
          style={[styles.input, { backgroundColor: t.fill, color: t.text }]}
        />
        <Text style={{ color: t.mutedText }}>
          Leave it empty to use the default address.
        </Text>

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: t.button },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={{ color: t.buttonText, fontWeight: "600" }}>Save</Text>
        </Pressable>

        {bench.customName ? (
          <Pressable onPress={handleReset}>
            <Text style={[styles.reset, { color: t.text }]}>
              Reset to address
            </Text>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 8 },
  safe: { flex: 1 },
  label: { fontSize: 14, fontWeight: "600" },
  input: { borderRadius: 12, padding: 14, fontSize: 16 },
  button: { borderRadius: 12, padding: 16, alignItems: "center", marginTop: 8 },
  reset: { textAlign: "center", textDecorationLine: "underline", padding: 12 },
});
