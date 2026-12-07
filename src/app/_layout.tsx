// Stack is the foundation for navigating between different screens in an app.  
import { Stack } from "expo-router";   
import { AuthProvider, useAuth } from "@/auth-context";
import { useTheme } from "@/hooks/use-theme";

export default function RootLayout() {
    return (
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    )
}

function RootNavigator() {
  const { signedIn } = useAuth()
  const t = useTheme()

  return (
    <Stack 
      screenOptions={{ 
        headerShown: false, 
        headerBackTitle: "Back",
        headerTintColor: t.text,
        headerTitleStyle: { color: t.text},
        }}
      >
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="spots"
          options={{ headerShown: true, title: "Popular Spots"}} />
        <Stack.Screen 
          name="spot/[id]"
          options={{ headerShown: true, title: "Details"}} />
      </Stack.Protected>

      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="sign-up" />
      </Stack.Protected>
    </Stack>
  )
}

