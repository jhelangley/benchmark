import { FlatList, Text, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";
import { useSaved } from "@/context/saved-context";
import { rememberBench } from "@/lib/bench-store";
import MenuButton from "@/components/Profile/menu-button";
import { useRouter } from "expo-router";

export default function SavedScreen() {
  const t = useTheme();
  const router = useRouter()
  const { saved } = useSaved();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
        
      <FlatList
        style={{ backgroundColor: t.background }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        data={saved}
        keyExtractor={(b) => b.properties["@id"]}
        ListHeaderComponent={
            saved.length > 0 ? (
                <Text style={[styles.hint, { color: t.mutedText}]}>
                    Press and hold a bench to rename it
                </Text>
            ) : undefined
        }
        ListEmptyComponent={
          <Text style={{ color: t.mutedText }}>
            No saved places yet. Tap &quot;Save this bench&quot; to add it here.
          </Text>
        }
        renderItem={({ item }) => {
            const [lon, lat] = item.geometry.coordinates
            const label = item.customName || `Bench: ${item.address?.split(",")[0] ?? `${lat.toFixed(4)}, ${lon.toFixed(4)}`}`

            return (
                <MenuButton
                    label={label}
                    icon="star"
                    iconColor={t.star}
                    onLongPress={() => {
                        router.push({pathname: "/rename-bench", params: { id: item.properties["@id"]}
                        })
                    }}
                    onPress={() => {
                        rememberBench(item)
                        router.push({pathname: "/bench", params: { id: item.properties["@id"]} 
                        })
                    }}
                />
            )
        }}
      ></FlatList>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  safe: { flex: 1 },
  hint: { fontSize: 13, textAlign: "center", marginBottom: 4 },
});
