// app/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counter/counterslice';
import todoReducer from './features/todos/todoslice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      counter: counterReducer,
      todos: todoReducer,
    },
  });
};

// ✅ Make sure these types are exported
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];