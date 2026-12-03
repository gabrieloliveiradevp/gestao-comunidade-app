import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
    </Stack>
  );
}
import { LogBox } from 'react-native';

// Adicione esta linha logo após os imports:
LogBox.ignoreAllLogs();