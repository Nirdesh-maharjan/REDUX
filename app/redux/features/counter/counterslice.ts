// app/redux/features/counter/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the type for our counter state
interface CounterState {
  value: number;
  status: 'idle' | 'loading' | 'failed';
  incrementAmount: number;
  
}

// Initial state
const initialState: CounterState = {
  value: 0,
  status: 'idle',
  incrementAmount: 1,
};

// Create the slice
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // Simple increment
    increment: (state) => {
      state.value += state.incrementAmount;
    },
    
    // Simple decrement
    decrement: (state) => {
      state.value -= state.incrementAmount;
    },
    
    // Increment by a specific amount
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    
    // Set increment amount
    setIncrementAmount: (state, action: PayloadAction<number>) => {
      state.incrementAmount = action.payload;
    },
    
    // Reset counter to zero
    reset: (state) => {
      state.value = 0;
      state.incrementAmount = 1;
      state.status = 'idle';
    },
    
    // Set loading status
    setLoading: (state) => {
      state.status = 'loading';
    },
    
    // Set error status
    setFailed: (state) => {
      state.status = 'failed';
    },
  },
});

// Export actions
export const { 
  increment, 
  decrement, 
  incrementByAmount, 
  setIncrementAmount,
  reset,
  setLoading,
  setFailed,
} = counterSlice.actions;

// Export reducer
export default counterSlice.reducer;