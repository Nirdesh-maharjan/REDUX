// app/components/Counter.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
  increment,
  decrement,
  incrementByAmount,
  setIncrementAmount,
  reset,
} from '../redux/features/counter/counterslice';

export default function Counter() {
  const [amount, setAmount] = useState<string>('1');
  const dispatch = useAppDispatch();
  
  // Use typed selector
  const { value, incrementAmount } = useAppSelector((state) => state.counter);

  const handleIncrementByAmount = () => {
    const numAmount = parseInt(amount);
    if (!isNaN(numAmount)) {
      dispatch(incrementByAmount(numAmount));
      setAmount('1');
    }
  };

  const handleSetIncrementAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAmount(val);
    const numVal = parseInt(val);
    if (!isNaN(numVal) && numVal > 0) {
      dispatch(setIncrementAmount(numVal));
    }
  };

  return (
    <div className="counter-container">
      <h2>Counter Example</h2>
      
      <div className="counter-value">
        <h3>Count: {value}</h3>
        <p>Increment Amount: {incrementAmount}</p>
      </div>

      <div className="counter-buttons">
        <button 
          onClick={() => dispatch(decrement())}
          className="btn btn-danger"
        >
          Decrement
        </button>
        
        <button 
          onClick={() => dispatch(increment())}
          className="btn btn-primary"
        >
          Increment
        </button>
        
        <button 
          onClick={() => dispatch(reset())}
          className="btn btn-warning"
        >
          Reset
        </button>
      </div>

      <div className="counter-input">
        <input
          type="number"
          value={amount}
          onChange={handleSetIncrementAmount}
          min="1"
          placeholder="Amount"
        />
        
        <button 
          onClick={handleIncrementByAmount}
          className="btn btn-success"
        >
          Add Amount
        </button>
      </div>

      <div className="counter-info">
        <p>Current count: {value}</p>
        <p>Will increment/decrement by: {incrementAmount}</p>
      </div>
    </div>
  );
}