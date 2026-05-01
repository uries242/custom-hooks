import { useState } from "react";

// CUSTOM HOOK
function useCounter(initialValue = 0) {                             // accepts a param, defaults to 0 if nothing is passed in
    const [count, setCount] = useState(initialValue);               // starts at w/e initialValue is

    const increment = () => setCount(count + 1)                     // adds 1 to the current count
    const decrement = () => setCount(count - 1)                     // subtracts 1 from current count
    const reset = () => setCount(initialValue)                      // goes backt to the original starting value, not zero
    
    return { count, increment, decrement, reset}                    // packs, returns & ships everything as an object to whoever calls this hook
}

// Functional Component
function CounterComponent() {
  const { count, increment, decrement, reset } = useCounter(5);     // Obj Destructuring. Each piece is its own variable ready to be used. Count starts at 5 not 0

  return (
    <div>
      <p>Count: {count}</p>                                         // Displays the current count value
      <button onClick={increment}>+</button>                        // calls increment hook from the CUSTOM HOOK when clicked
      <button onClick={decrement}>-</button>                        // calls decrement hook from.....
      <button onClick={reset}>Reset</button>                        // calls reset, jumps back to 5 not 0!
    </div>
  );
}

export default CounterComponent;

// Notes
// Notice how CounterComponent has no logic. The Destructuring did all the heavy lifting 
