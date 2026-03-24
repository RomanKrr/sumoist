import { Stack } from "expo-router";
import "../global.css";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { ImageBackground } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

// 🔥 створюємо клієнт
const queryClient = new QueryClient();

export default function RootLayout() {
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