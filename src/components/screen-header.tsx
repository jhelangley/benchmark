import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons} from '@expo/vector-icons'
import { useTheme } from "@/hooks/use-theme";

type Props = {
    title: string;
}

export default function Screenheader({ title }: Props) {
    const t = useTheme()
    return (
        <View style={[styles.container, { backgroundColor: t.surface }]}>
            <MaterialCommunityIcons name="bench" size={28} color={t.text} />
            <Text style={[styles.title, { color: t.text }]}>{title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 12,
  },
  title: {
    fontSize: 22,
  },
});