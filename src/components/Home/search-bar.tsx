import { TextInput, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";

type Props ={
    value: string,
    // onChange is a react native prop for updating TextInput
    onChangeText: (text: string) => void,
    onSubmit?: () => void,
}

export default function Searchbar({
    value, 
    onChangeText, 
    onSubmit}: Props) {
        const t = useTheme()

        return(
            <View style={[styles.container, {backgroundColor: t.surface, borderColor: t.border}]}>
                <Ionicons name='search' size={20} color={t.text}/>
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmit}
                    placeholder="Search for a bench location"
                    placeholderTextColor={t.mutedText}
                    accessibilityLabel="Search for a bench location"
                    returnKeyType="search"
                    autoCorrect={false}
                    style={[styles.input, {color: t.text}]}/>
            </View>
        )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    minHeight: 48,
  },
  input: { flex: 1, fontSize: 16 },
});