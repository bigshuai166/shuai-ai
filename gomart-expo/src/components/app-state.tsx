import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type AssistantTurn = {
  id: string;
  prompt: string;
  response: string;
  followup: string | null;
  products: 'hidden' | 'loading' | 'ready';
  status: 'thinking' | 'responding' | 'products-loading' | 'followup-thinking' | 'complete' | 'stopped';
};

type AppState = {
  cartCount: number;
  addToCart: (quantity: number) => void;
  changeCartCount: (quantity: number) => void;
  assistantTurns: AssistantTurn[];
  addAssistantMessage: (value: string) => void;
  stopAssistantMessages: () => void;
};

const AppStateContext = createContext<AppState | null>(null);

function previewReply(prompt: string) {
  const normalized = prompt.toLowerCase();
  if (/gift|present|mother/.test(normalized)) {
    return 'I’ll help narrow it down by style and budget. Here are two sunglasses from this preview catalog to compare.';
  }
  if (/under|budget|price|\$|dollar/.test(normalized)) {
    return 'I’ll compare the available options with your budget in mind. Here are two sunglasses from this preview catalog.';
  }
  return `I’ve got your request: “${prompt}”. Here are two sunglasses from this preview catalog to compare.`;
}

function followupFor(prompt: string) {
  return /gift|present|mother/i.test(prompt)
    ? 'Would you like to explore more gift options?'
    : 'Would you like to compare the two styles?';
}

export function AppProvider({ children }: PropsWithChildren) {
  const [cartCount, setCartCount] = useState(0);
  const [assistantTurns, setAssistantTurns] = useState<AssistantTurn[]>([]);
  const assistantTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const assistantSequence = useRef(0);
  const addToCart = useCallback((quantity: number) => setCartCount((current) => current + Math.max(1, quantity)), []);
  const changeCartCount = useCallback((quantity: number) => setCartCount(Math.max(0, Math.floor(quantity))), []);
  const clearAssistantTimers = useCallback(() => {
    assistantTimers.current.forEach((timer) => clearTimeout(timer));
    assistantTimers.current.clear();
  }, []);
  const addAssistantMessage = useCallback((prompt: string) => {
    const id = `${Date.now()}-${assistantSequence.current++}`;
    setAssistantTurns((current) => [...current, {
      id,
      prompt,
      response: '',
      followup: null,
      products: 'hidden',
      status: 'thinking',
    }]);

    const schedule = (patch: Partial<Omit<AssistantTurn, 'id' | 'prompt'>>, delay: number) => {
      const timer = setTimeout(() => {
        assistantTimers.current.delete(timer);
        setAssistantTurns((current) => current.map((turn) => turn.id === id ? { ...turn, ...patch } : turn));
      }, delay);
      assistantTimers.current.add(timer);
    };

    const words = previewReply(prompt).split(' ');
    const batchCount = Math.min(10, words.length);
    const wordsPerBatch = Math.ceil(words.length / batchCount);
    schedule({ status: 'responding', products: 'loading' }, 2750);
    Array.from({ length: batchCount }, (_, batchIndex) => {
      const end = Math.min(words.length, (batchIndex + 1) * wordsPerBatch);
      schedule({ response: words.slice(0, end).join(' ') }, 2750 + batchIndex * 110);
    });
    schedule({ products: 'ready' }, 4000);
    schedule({ status: 'followup-thinking' }, 5000);
    schedule({ status: 'complete', followup: followupFor(prompt) }, 6400);
  }, []);
  const stopAssistantMessages = useCallback(() => {
    clearAssistantTimers();
    setAssistantTurns((current) => current.map((turn) => turn.status === 'complete' || turn.status === 'stopped' ? turn : { ...turn, status: 'stopped', products: turn.products === 'ready' ? 'ready' : 'hidden' }));
  }, [clearAssistantTimers]);
  useEffect(() => clearAssistantTimers, [clearAssistantTimers]);

  const value = useMemo(
    () => ({
      cartCount,
      addToCart,
      changeCartCount,
      assistantTurns,
      addAssistantMessage,
      stopAssistantMessages,
    }),
    [
      addAssistantMessage,
      addToCart,
      assistantTurns,
      cartCount,
      changeCartCount,
      stopAssistantMessages,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error('useAppState must be used inside AppProvider');
  return value;
}
