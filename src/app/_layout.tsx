import { AuthProvider, useAuth } from "@/context/auth-context";
import { ProfileProvider } from "@/context/profile-context";
import { SavedProvider } from "@/context/saved-context";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";

// Stack is the foundation for navigating between different screens in an app.
import { Stack } from "expo-router";
import { Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SearchProvider } from "@/context/search-context";

export default function RootLayout() {
  return (
    <SearchProvider>
      <AuthProvider>
        <SavedProvider>
          <ProfileProvider>
            <RootNavigator />
          </ProfileProvider>
        </SavedProvider>
      </AuthProvider>
    </SearchProvider>
  );
}

function RootNavigator() {
  const { signedIn } = useAuth();
  const t = useTheme();
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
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
            headerLeft: () => (
              <Pressable onPress={() => router.back()} hitSlop={15}>
                <Ionicons name="close" size={26} color={t.text} />
              </Pressable>
            ),
          }}
        />
        <Stack.Screen 
          name="rename-bench"
          options={{
            headerShown: true,
            title: "Edit Bench",
            presentation: "modal",
            headerLeft: () => (
              <Pressable
                onPress={() => router.back()}
                hitSlop={15}
                >
                  <Ionicons name="close" size={26} color={t.text} />
              </Pressable>
            )
          }}
          />
        <Stack.Screen 
          name="saved"
          options={{headerShown: true, title: "Saved Benches"}}
          />
        
        <Stack.Screen 
          name="focus"
          options={{ headerShown:true, title: "Start Focus"}}
          />
      </Stack.Protected>

      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="sign-up" />
      </Stack.Protected>
    </Stack>
  );
}
