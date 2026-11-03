import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { DetailScreen, RouteFrame } from '../../components/gomart-screens';
import { useAppState } from '../../components/app-state';

export default function ProductRoute() {
  const { addToCart } = useAppState();
  const { variant } = useLocalSearchParams<{ variant?: string }>();
  const [quantity, setQuantity] = useState(3);
  const unitPrice = variant === 'black' ? 34.99 : 249;
  const total = useMemo(() => unitPrice * quantity, [quantity, unitPrice]);

  return (
    <RouteFrame>
      <DetailScreen
        quantity={quantity}
        total={total}
        productVariant={variant === 'black' ? 'black' : 'premium'}
        onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        onAdd={() => addToCart(quantity)}
        onQuantityChange={setQuantity}
        onBuy={() => {
          addToCart(quantity);
          router.push('/bag');
        }}
      />
    </RouteFrame>
  );
}
