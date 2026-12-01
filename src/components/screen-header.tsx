import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons} from '@expo/vector-icons'

type Props = {
    title: string;
}

export default function Screenheader({ title }: Props) {
    return (
        <View style={styles.container}>
            <MaterialCommunityIcons name="bench" size={28} />
            <Text style={styles.title}>{title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 12,
    // backgroundColor: palette.surface,
  },
  title: {
    fontSize: 22,
    // color: palette.text,
  },
});