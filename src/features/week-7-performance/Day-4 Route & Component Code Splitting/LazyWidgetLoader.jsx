import { lazy, Suspense, useState } from "react";

const LazyReportModule = lazy(
  () =>
    new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            default: function ReportModule() {
              return (
                <div style={{ padding: "12px", background: "#f1f5f9", borderRadius: "8px", marginTop: "10px" }}>
                  <strong>Loaded Chunk:</strong> Heavy Chart & Export Bundle Ready
                </div>
              );
            },
          }),
        500
      )
    )
);

export default function LazyWidgetLoader() {
  const [showReport, setShowReport] = useState(false);

  return (
    <div className="demo-card">
      <h3>Dynamic Import with React.lazy & Suspense</h3>
      <button onClick={() => setShowReport(true)}>Load Report Chunk</button>
      {showReport && (
        <Suspense fallback={<p>Downloading component bundle...</p>}>
          <LazyReportModule />
        </Suspense>
      )}
    </div>
  );
}