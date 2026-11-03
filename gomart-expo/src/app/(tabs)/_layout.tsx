import { Tabs, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNav, type Tab } from '../../components/gomart-screens';
import { useAppState } from '../../components/app-state';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { cartCount } = useAppState();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 74 + insets.bottom,
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
      tabBar={({ state }) => (
        <BottomNav
          active={(state.routes[state.index].name === 'index' ? 'discover' : state.routes[state.index].name) as Tab}
          count={cartCount}
          bottomInset={insets.bottom}
          onChange={(next) => next === 'assistant'
            ? router.push('/assistant')
            : router.navigate(next === 'discover' ? '/' : `/${next}`)}
        />
      )}
    >
      <Tabs.Screen name="index" options={{ title: 'Discover' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="bag" options={{ title: 'Bag' }} />
    </Tabs>
  );
}
