import { memo, useState } from "react";

const MetricRow = memo(function MetricRow({ label, score }) {
  return (
    <li>
      {label}: <strong>{score}</strong>
    </li>
  );
});

export default function MemoizedRowList() {
  const [tick, setTick] = useState(0);
  const [rows] = useState([
    { id: 1, label: "Lighthouse Performance", score: 99 },
    { id: 2, label: "Accessibility Score", score: 100 },
    { id: 3, label: "Best Practices", score: 96 },
  ]);

  return (
    <div className="demo-card">
      <h3>React.memo Child Isolation</h3>
      <button onClick={() => setTick((t) => t + 1)}>Parent Re-render ({tick})</button>
      <ul>
        {rows.map((r) => (
          <MetricRow key={r.id} label={r.label} score={r.score} />
        ))}
      </ul>
    </div>
  );
}