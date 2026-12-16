import { useState, useRef } from "react";

export default function RenderCounter() {
  const [count, setCount] = useState(0);
  const [label, setLabel] = useState("Analytics Panel");
  const renders = useRef(0);
  renders.current += 1;

  return (
    <div className="demo-card">
      <h3>{label}</h3>
      <p>Commit Render Count: <strong>{renders.current}</strong></p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => setCount((c) => c + 1)}>Increment ({count})</button>
        <button onClick={() => setLabel((l) => (l === "Analytics Panel" ? "Live Telemetry" : "Analytics Panel"))}>
          Toggle Title
        </button>
      </div>
    </div>
  );
}