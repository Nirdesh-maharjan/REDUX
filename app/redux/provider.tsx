// app/redux/provider.tsx
'use client';

import { useRef, useEffect } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const storeRef = useRef<AppStore | null>(null);

  // Create store only once
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  // Load from localStorage after mount
  useEffect(() => {
    if (typeof window !== 'undefined' && storeRef.current) {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        storeRef.current.dispatch({
          type: 'todos/loadTodos',
          payload: JSON.parse(savedTodos),
        });
      }
    }
  }, []); // Empty array = run once after mount

  return <Provider store={storeRef.current}>{children}</Provider>;
}