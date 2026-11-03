import { router, useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, useWindowDimensions } from 'react-native';
import { AssistantScreen, RouteFrame } from '../components/gomart-screens';
import { useAppState } from '../components/app-state';

export default function AssistantRoute() {
  const { width } = useWindowDimensions();
  const isFocused = useIsFocused();
  const {
    assistantTurns,
    addAssistantMessage,
    stopAssistantMessages,
  } = useAppState();
  const [query, setQuery] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const sendQuery = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    addAssistantMessage(trimmed);
    setQuery('');
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const stopResponse = () => stopAssistantMessages();
  const isGenerating = assistantTurns.some((turn) => turn.status !== 'complete' && turn.status !== 'stopped');

  return (
    <RouteFrame>
      <AssistantScreen
        width={width}
        query={query}
        turns={assistantTurns}
        setQuery={setQuery}
        onSend={sendQuery}
        onStop={stopResponse}
        isGenerating={isGenerating}
        isFocused={isFocused}
        keyboardVisible={keyboardVisible}
        onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        onOpenBag={() => router.push('/bag')}
      />
    </RouteFrame>
  );
}
