import { Stack } from "expo-router";
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import "../global.css";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { ImageBackground } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null; // або splash screen
  }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <QueryClientProvider client={queryClient}>
        <ImageBackground
          source={require("../assets/images/bg.png")}
          style={{ flex: 1 }}
          resizeMode="cover"
        >
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "slide_from_bottom",
              gestureEnabled: true,
              gestureDirection: "horizontal",
              contentStyle: { backgroundColor: "transparent" },
            }}
          />
        </ImageBackground>
      </QueryClientProvider>
    </ClerkProvider>
  );
}