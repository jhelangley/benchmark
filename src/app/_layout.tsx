// Stack is the foundation for navigating between different screens in an app.  
import { Stack } from "expo-router";   
import { AuthProvider, useAuth } from "@/auth-context";

export default function RootLayout() {
    return (
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    )
}

function RootNavigator() {
  const { signedIn } = useAuth()

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="spots" />
        <Stack.Screen name="spot/[id]" />
      </Stack.Protected>

      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="sign-up" />
      </Stack.Protected>
    </Stack>
  )
}

