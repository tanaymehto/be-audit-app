import { Tabs } from 'expo-router/js-tabs';
import { BottomBar } from '../../components/BottomBar';
import { color, font } from '../../lib/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={({ state, navigateToTab }) => (
        <BottomBar
          current={state.routes[state.index].name}
          onSelect={(name) => {
            const route = state.routes.find((r) => r.name === name);
            if (route) navigateToTab(route.key);
          }}
        />
      )}
      screenOptions={{
        headerStyle: { backgroundColor: color.navy },
        headerTintColor: '#fff',
        headerTitleStyle: { fontFamily: font.bold, fontSize: 17 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false }} />
      <Tabs.Screen name="updates" options={{ title: 'Updates' }} />
      <Tabs.Screen name="downloads" options={{ title: 'Downloads' }} />
      <Tabs.Screen name="help" options={{ title: 'Help' }} />
    </Tabs>
  );
}
