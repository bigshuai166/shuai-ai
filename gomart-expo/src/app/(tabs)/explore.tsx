import { useWindowDimensions } from 'react-native';
import { ExploreScreen, RouteFrame } from '../../components/gomart-screens';

export default function ExploreRoute() {
  const { width } = useWindowDimensions();
  return (
    <RouteFrame>
      <ExploreScreen width={width} />
    </RouteFrame>
  );
}
