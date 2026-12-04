// Stack is the foundation for navigating between different screens in an app.  
import { Stack } from "expo-router";   
import '@/global.css';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useTheme } from "@/hooks/use-theme";

export default function RootLayout() {
  const t = useTheme()
    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="spots" options={{ headerShown: true, title: "Popular Spots", headerTintColor: t.text, headerBackTitle: "Back"}} />
        </Stack>
    );
}

