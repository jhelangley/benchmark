import { SymbolView } from "expo-symbols";
import { StyleSheet, View, Pressable, Text } from "react-native";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  label: string;
  theme?: "primary";
  onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
  const t = useTheme();

  if (theme === "primary") {
    return (
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, styles.primaryButton]} onPress={onPress}>
            <SymbolView 
            name={{ ios: 'photo', android: 'image', web: 'image'}} 
            size={18}
            tintColor="#25292e"
            />
          <Text style={[styles.buttonLabel, { color: '#25292e'} ]}>{label}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Pressable
        accessibilityRole="button"
        style={[
          styles.button,
          styles.defaultButton,
          { backgroundColor: t.background, borderColor: t.border },
        ]}
        onPress={onPress}
      >
        <Text style={[styles.buttonLabel, { color: t.text }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
   primaryButton: {
    backgroundColor: '#ffd33d',
  },
  defaultButton: {
    borderWidth: 1,
  },
  buttonLabel: {
    fontSize: 16,
  },
});
