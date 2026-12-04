import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons} from '@expo/vector-icons'
import { Image } from "expo-image";
import { useTheme } from "@/hooks/use-theme";

const Logo = require('../../assets/images/benchmark-logo.jpg')

type Props = {
    title: string;
}

export default function Screenheader({title}: Props) {
    const t = useTheme()
    return (
        <View style={[styles.container]}>
            <Image source={Logo} style={styles.logo} contentFit="contain" accessibilityLabel={title} />
            {/* <MaterialCommunityIcons name="bench" size={28} color={t.text} />
            <Text style={[styles.title, { color: t.text }]}>{title}</Text> */}
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 5,
  },
 logo: { width: 200, height: 100 },
});