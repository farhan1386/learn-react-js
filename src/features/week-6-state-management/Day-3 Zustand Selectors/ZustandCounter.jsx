// Pattern: Atomic Zustand Store with Fine-Grained Selectors
// Install: npm install zustand

import { useState } from "react";

// Example Zustand Store Blueprint:
// import { create } from "zustand";
// export const useMetricsStore = create((set) => ({
//   usersOnline: 42,
//   alerts: 2,
//   incrementUsers: () => set((s) => ({ usersOnline: s.usersOnline + 1 })),
//   clearAlerts: () => set({ alerts: 0 }),
// }));

export default function ZustandCounter() {
  const [usersOnline, setUsersOnline] = useState(42);
  const [alerts, setAlerts] = useState(2);

  return (
    <div className="demo-card">
      <h3>Selector-Driven Store Pattern</h3>
      <p>Active Users: {usersOnline} | Unread Alerts: {alerts}</p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => setUsersOnline((u) => u + 1)}>+1 Active User</button>
        <button onClick={() => setAlerts(0)}>Clear Alerts</button>
      </div>
    </div>
  );
}