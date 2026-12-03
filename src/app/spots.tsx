import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { useTheme } from "@/hooks/use-theme";
import SpotCard from "@/components/Home/spot-card";
import { mockSpots } from "@/data/mock-spots";
import { useRouter } from "expo-router";

export default function SpotsScreen() {
    const t = useTheme()
    const router = useRouter()
    return (
        <SafeAreaView edges={["bottom"]} style={[styles.safe, { backgroundColor: t.background}]}>
            <Stack.Screen options={{ headerShown: true, title: "Popular Spots", headerTintColor: t.text, headerBackTitle: "Back"}} />
            <FlatList
                contentInsetAdjustmentBehavior="automatic"
                data={mockSpots}
                keyExtractor={(spot) => spot.id}
                contentContainerStyle={styles.list}
                renderItem={({item}) => (
                    <SpotCard
                        name={item.name}
                        distance={item.distanceMetres}
                        image={item.image}
                        style={styles.card}
                        onPress={() => router.push({ pathname: "/spot/[id]", params: {id: item.id}})} 
                        />
                )}
                />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  list: { padding: 16, gap: 16 },
  card: { width: "100%" },
});