// app/redux/hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Custom selector hooks for specific slices
export const useCounter = () => {
  return useAppSelector((state) => state.counter);
};

export const useTodos = () => {
  return useAppSelector((state) => state.todos);
};

export const useFilteredTodos = () => {
  const { items, filter } = useAppSelector((state) => state.todos);
  
  switch (filter) {
    case 'active':
      return items.filter(todo => !todo.completed);
    case 'completed':
      return items.filter(todo => todo.completed);
    default:
      return items;
  }
};