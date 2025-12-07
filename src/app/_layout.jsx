import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <Stack screenOptions={{
        headerShown: false
      }}>
        <Stack.Screen name='index' />
        <Stack.Screen name='/(auth)/login' />
        <Stack.Screen name='/(auth)/signup' />
      </Stack>
    </KeyboardProvider>
  )
}
