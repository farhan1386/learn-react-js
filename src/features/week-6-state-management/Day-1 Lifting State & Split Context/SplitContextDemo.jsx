import { createContext, useContext, useState } from "react";

const CountStateContext = createContext(0);
const CountDispatchContext = createContext(null);

function CountDisplay() {
  const count = useContext(CountStateContext);
  return <p>Current Count: <strong>{count}</strong></p>;
}

function CountControls() {
  const setCount = useContext(CountDispatchContext);
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default function SplitContextDemo() {
  const [count, setCount] = useState(0);
  return (
    <CountStateContext.Provider value={count}>
      <CountDispatchContext.Provider value={setCount}>
        <div className="demo-card">
          <h3>Split State & Dispatch Context</h3>
          <CountDisplay />
          <CountControls />
        </div>
      </CountDispatchContext.Provider>
    </CountStateContext.Provider>
  );
}