import { useState, useDeferredValue } from "react";

export default function DeferredAnalytics() {
  const [metricInput, setMetricInput] = useState("LCP: 1.2s | INP: 45ms | CLS: 0.01");
  const deferredMetric = useDeferredValue(metricInput);
  const isStale = metricInput !== deferredMetric;

  return (
    <div className="demo-card">
      <h3>Core Web Vitals & useDeferredValue</h3>
      <input
        value={metricInput}
        onChange={(e) => setMetricInput(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <div style={{ opacity: isStale ? 0.6 : 1, transition: "opacity 150ms ease" }}>
        <strong>Committed Telemetry Snapshot:</strong> {deferredMetric}
      </div>
    </div>
  );
}