// Stack is the foundation for navigating between different screens in an app.
import { AuthProvider, useAuth } from "@/context/auth-context";
import { ProfileProvider } from "@/context/profile-context";
import { useTheme } from "@/hooks/use-theme";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <RootNavigator />
      </ProfileProvider>
    </AuthProvider>
  );
}

function RootNavigator() {
  const { signedIn } = useAuth();
  const t = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerBackTitle: "Back",
        headerTintColor: t.text,
        headerTitleStyle: { color: t.text },
      }}
    >
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="spots"
          options={{ headerShown: true, title: "Popular Spots" }}
        />
        <Stack.Screen
          name="spot/[id]"
          options={{ headerShown: true, title: "Details" }}
        />
        <Stack.Screen
          name="bench"
          options={{ headerShown: true, title: "Bench" }}
        />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: true,
            title: "Edit Profile",
            presentation: "modal",
          }}
        />
      </Stack.Protected>

      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="sign-up" />
      </Stack.Protected>
    </Stack>
  );
}
