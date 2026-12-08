import { useAuth } from "@/context/auth-context";
import { useTheme } from "@/hooks/use-theme";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Props = {
  mode: "sign-in" | "sign-up";
};

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
};

function Field({
  label,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
}: FieldProps) {
  const t = useTheme();
  return (
    <View style={styles.field}>
      <Text style={{ color: t.text, fontSize: 16 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        accessibilityLabel={label}
        placeholderTextColor={t.mutedText}
        style={[
          styles.input,
          { color: t.text, backgroundColor: t.fill, borderColor: t.border },
        ]}
      />
    </View>
  );
}

export default function AuthForm({ mode }: Props) {
  const t = useTheme();
  const router = useRouter();
  const { signIn } = useAuth();
  const isSignUp = mode === "sign-up";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // error holds the message the user sees when something is wrong
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setError(null);
    signIn();
    router.replace("/");
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          accessibilityRole="header"
          style={[styles.title, { color: t.text }]}
        >
          {isSignUp ? "Create an account:" : "Welcome Back:"}
        </Text>

        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error ? (
          <Text accessibilityRole="alert" style={{ color: t.error }}>
            {error}
          </Text>
        ) : null}
        
          <Pressable
            onPress={handleSubmit}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: t.button },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text
              style={{ color: t.buttonText, fontWeight: "600", fontSize: 16 }}
            >
              {isSignUp ? "Sign up" : "Sign in"}
            </Text>
          </Pressable>

        <Link
          href={isSignUp ? "/sign-in" : "/sign-up"}
          style={[styles.link, { color: t.text }]}
        >
          {isSignUp ? "Already have an account? Sign in" : "No account? Sign up"}
        </Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 16 },
  title: { fontSize: 28, fontWeight: "600" },
  field: { gap: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  button: {
    borderRadius: 20,
    paddingVertical: 15,
    marginTop: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  link: {
    textAlign: "center",
    textDecorationLine: "underline",
    paddingVertical: 12,
  },
});
