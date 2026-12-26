import { NotoSans_400Regular } from '@expo-google-fonts/noto-sans/400Regular';
import { NotoSans_600SemiBold } from '@expo-google-fonts/noto-sans/600SemiBold';
import { NotoSans_700Bold } from '@expo-google-fonts/noto-sans/700Bold';
import { NotoSans_700Bold_Italic } from '@expo-google-fonts/noto-sans/700Bold_Italic';
import { NotoSans_800ExtraBold } from '@expo-google-fonts/noto-sans/800ExtraBold';
import { useFonts } from 'expo-font';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useTappedReminder } from '../lib/notifications';
import { ScheduleProvider } from '../lib/ScheduleProvider';
import { color, font } from '../lib/theme';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = { initialRouteName: '(tabs)' };

function OpenTappedReminder() {
  const tapped = useTappedReminder();
  useEffect(() => {
    if (tapped) router.navigate('/schedule');
  }, [tapped]);
  return null;
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    NotoSans_400Regular, NotoSans_600SemiBold, NotoSans_700Bold, NotoSans_700Bold_Italic, NotoSans_800ExtraBold,
  });
  const ready = loaded || !!error;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;
  return (
    <ScheduleProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: color.navy },
          headerTintColor: '#fff',
          headerTitleStyle: { fontFamily: font.bold, fontSize: 17 },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: color.page },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ title: 'Welcome Message' }} />
        <Stack.Screen name="team" options={{ title: 'Assessment Team' }} />
        <Stack.Screen name="schedule" options={{ title: 'BE Assessment Schedule' }} />
        <Stack.Screen name="document/[id]" options={{ title: 'Document' }} />
        <Stack.Screen name="contacts" options={{ title: 'Important Contact Nos' }} />
        <Stack.Screen name="site" options={{ title: 'Site Information Guide' }} />
        <Stack.Screen name="places" options={{ title: 'Places to Visit' }} />
        <Stack.Screen name="about" options={{ title: 'About Us' }} />
      </Stack>
      <OpenTappedReminder />
    </ScheduleProvider>
  );
}
