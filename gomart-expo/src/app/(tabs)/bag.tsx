import { router } from 'expo-router';
import { useAppState } from '../../components/app-state';
import { BagScreen, RouteFrame } from '../../components/gomart-screens';

export default function BagRoute() {
  const { cartCount, changeCartCount } = useAppState();
  return (
    <RouteFrame>
      <BagScreen
        count={cartCount}
        total={249 * cartCount}
        onBack={() => router.navigate('/')}
        onCountChange={changeCartCount}
      />
    </RouteFrame>
  );
}
