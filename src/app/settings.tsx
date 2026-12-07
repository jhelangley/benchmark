import { useProfile } from "@/context/profile-context";
import { useTheme } from "@/hooks/use-theme";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Settings() {
  const t = useTheme();
  const router = useRouter();
  const { name, avatarUri, updateProfile } = useProfile();
  const [draftName, setDraftName] = useState(name);
  const [draftAvatar, setDraftAvatar] = useState(avatarUri);
  const [error, setError] = useState("");

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setDraftAvatar(result.assets[0].uri);
    }
  }

  function handleSave() {
    const trimmed = draftName.trim();
    if (!trimmed) {
      setError("Name can't be empty");
      return;
    }

    updateProfile({ name: trimmed, avatarUri: draftAvatar });
    router.back();
  }
  return (
    <View style={[styles.screen, { backgroundColor: t.background }]}>
      <Pressable onPress={pickImage} style={styles.avatarWrap}>
        {draftAvatar ? (
          <Image source={{ uri: draftAvatar }} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.avatar,
              styles.placeholder,
              { backgroundColor: t.fill },
            ]}
          >
            <Text style={{ color: t.text, fontSize: 36 }}>
              {draftName.trim().charAt(0).toUpperCase() || "?"}
            </Text>
          </View>
        )}
        <Text style={{ color: t.text, marginTop: 8 }}>Change photo</Text>
      </Pressable>
      {draftAvatar && (
        <Pressable onPress={() => setDraftAvatar(null)}>
          <Text style={[styles.remove, { color: t.text }]}>Remove photo</Text>
        </Pressable>
      )}
      <Text style={[styles.label, { color: t.text }]}>Name</Text>
      <TextInput
        value={draftName}
        onChangeText={setDraftName}
        placeholder="Your name"
        placeholderTextColor="#888"
        autoCapitalize="words"
        style={[styles.input, { backgroundColor: t.fill, color: t.text }]}
      />
      {error ? <Text style={{ color: t.error }}>{error}</Text> : null}
      <Pressable
        onPress={handleSave}
        style={({ pressed }) => [
          styles.save,
          { backgroundColor: t.fill },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={{ color: t.text, fontWeight: "600" }}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 8 },
  avatarWrap: { alignItems: "center", marginVertical: 5, padding: 30 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  placeholder: { alignItems: "center", justifyContent: "center" },
  remove: { textAlign: "center" },
  label: { fontSize: 14, fontWeight: "600" },
  input: { borderRadius: 12, padding: 14, fontSize: 16 },
  save: { borderRadius: 12, padding: 16, alignItems: "center", marginTop: 8 },
});
