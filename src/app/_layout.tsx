import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { ConvexProvider, ConvexReactClient } from "convex/react";

export default function RootLayout() {
  const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});
  return (
    <ConvexProvider client={convex}>
    <KeyboardProvider>
      <Stack screenOptions={{
        headerShown: false
      }}>
        <Stack.Screen name='index' />
        <Stack.Screen name='/(auth)/login' />
        <Stack.Screen name='/(auth)/signup' />
      </Stack>
    </KeyboardProvider>
    </ConvexProvider>
  )
}
