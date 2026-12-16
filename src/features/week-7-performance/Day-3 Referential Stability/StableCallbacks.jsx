import { memo, useState, useMemo, useCallback } from "react";

const ActionButton = memo(function ActionButton({ onAction, label }) {
  return <button onClick={onAction}>{label}</button>;
});

export default function StableCallbacks() {
  const [multiplier, setMultiplier] = useState(2);
  const [unrelatedCount, setUnrelatedCount] = useState(0);

  const numbers = useMemo(() => [1, 2, 3, 4, 5], []);
  const scaledTotal = useMemo(
    () => numbers.reduce((sum, n) => sum + n * multiplier, 0),
    [numbers, multiplier]
  );

  const handleDoubleMultiplier = useCallback(() => {
    setMultiplier((m) => m + 1);
  }, []);

  return (
    <div className="demo-card">
      <h3>Referential Stability (useMemo + useCallback)</h3>
      <p>Scaled Total (×{multiplier}): <strong>{scaledTotal}</strong></p>
      <div style={{ display: "flex", gap: "8px" }}>
        <ActionButton onAction={handleDoubleMultiplier} label="Increase Multiplier" />
        <button onClick={() => setUnrelatedCount((c) => c + 1)}>
          Unrelated State ({unrelatedCount})
        </button>
      </div>
    </div>
  );
}