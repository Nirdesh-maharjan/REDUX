// app/redux/features/todos/todoSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid'; // npm install uuid

// Define Todo type
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

// Define filter types
export type TodoFilter = 'all' | 'active' | 'completed';

// Define state type
interface TodoState {
  items: Todo[];
  filter: TodoFilter;
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: TodoState = {
  items: [],
  filter: 'all',
  loading: false,
  error: null,
};

// Create the slice
const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Add new todo
    addTodo: {
      reducer: (state, action: PayloadAction<Todo>) => {
        state.items.push(action.payload);
      },
      prepare: (text: string) => ({
        payload: {
          id: uuidv4(),
          text,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      }),
    },
    
    // Toggle todo completion
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    
    // Delete todo
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
    
    // Update todo text
    updateTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.items.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
    
    // Set filter
    setFilter: (state, action: PayloadAction<TodoFilter>) => {
      state.filter = action.payload;
    },
    
    // Clear completed todos
    clearCompleted: (state) => {
      state.items = state.items.filter(todo => !todo.completed);
    },
    
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    // Set error
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    // Load todos from storage (for persistence)
    loadTodos: (state, action: PayloadAction<Todo[]>) => {
      state.items = action.payload;
    },
  },
});

// Export actions
export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  setFilter,
  clearCompleted,
  setLoading,
  setError,
  loadTodos,
} = todoSlice.actions;

// Export reducer
export default todoSlice.reducer;