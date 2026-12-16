import { useState } from "react";

const TOTAL_ROWS = 5000;
const ROW_HEIGHT = 36;
const VIEWPORT_HEIGHT = 216;

export default function VirtualizedFeed() {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 2;
  const endIndex = Math.min(TOTAL_ROWS, startIndex + visibleCount);

  const visibleRows = [];
  for (let i = startIndex; i < endIndex; i++) {
    visibleRows.push(i);
  }

  return (
    <div className="demo-card">
      <h3>Windowed List ({TOTAL_ROWS.toLocaleString()} Virtual Rows)</h3>
      <div
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        style={{
          height: `${VIEWPORT_HEIGHT}px`,
          overflowY: "auto",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        <div style={{ height: `${TOTAL_ROWS * ROW_HEIGHT}px`, position: "relative" }}>
          {visibleRows.map((index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                top: `${index * ROW_HEIGHT}px`,
                height: `${ROW_HEIGHT}px`,
                left: 0,
                right: 0,
                padding: "8px 12px",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              Log Entry #{index + 1} — Mounted only while in viewport
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}