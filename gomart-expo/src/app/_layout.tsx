import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { View } from 'react-native';
import { AppProvider } from '../components/app-state';

export default function RootLayout() {
  const [loaded] = useFonts({
    Inter: Inter_400Regular,
    InterMedium: Inter_500Medium,
    InterSemiBold: Inter_600SemiBold,
    InterBold: Inter_700Bold,
  });

  if (!loaded) return <View style={{ flex: 1, backgroundColor: '#FBFBFA' }} />;

  return (
    <AppProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="assistant" options={{ presentation: 'card', animation: 'fade', animationDuration: 320 }} />
          <Stack.Screen name="product/[id]" options={{ presentation: 'card' }} />
        </Stack>
      </View>
    </AppProvider>
  );
}
