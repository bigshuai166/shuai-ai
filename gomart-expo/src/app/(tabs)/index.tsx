import { router } from 'expo-router';
import { useAppState } from '../../components/app-state';
import { DiscoverScreen, RouteFrame } from '../../components/gomart-screens';

export default function DiscoverRoute() {
  const { addAssistantMessage } = useAppState();

  const submitQuestion = (value: string) => {
    const question = value.trim();
    if (!question) return;
    addAssistantMessage(question);
    router.push('/assistant');
  };

  return (
    <RouteFrame>
      <DiscoverScreen
        onAsk={submitQuestion}
        onOpenBag={() => router.navigate('/bag')}
      />
    </RouteFrame>
  );
}
