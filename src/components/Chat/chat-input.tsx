import { Pressable, View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";

type Props = {
    value: string;
    onChangeText: (text: string) => void;
    onSend: () => void;
    disabled?: boolean;
}

export default function ChatInput({value, onChangeText, onSend, disabled = false}: Props) {
    const t = useTheme()
    // Prevents empty string or whitespace from being submitted and prevents request stacking.
    const canSend = value.trim().length > 0 && !disabled;

    return (
    <View style={[styles.container, {backgroundColor: t.fill, borderColor: t.border}]}>
        <TextInput 
            value={value}
            onChangeText={onChangeText}
            onSubmitEditing={onSend}
            placeholder="Reply"
            placeholderTextColor={t.mutedText}
            accessibilityLabel="Message Benchy"
            multiline
            returnKeyType="send"
            style={[styles.input, { color: t.text }]}
        />
        <Pressable
            onPress={onSend}
            disabled={!canSend}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            style={[styles.send, !canSend && styles.dim]}
        >
            <Ionicons name="arrow-up-circle" size={30} color={t.text}/>
        </Pressable>
    </View>
)
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 8,
    paddingLeft: 16,
    paddingRight: 8,
  },
  input: { flex: 1, fontSize: 16, maxHeight: 120, paddingVertical: 8 },
  send: { padding: 2 },
  dim: { opacity: 0.4 },
});