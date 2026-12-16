# Learn React JS (`learn-react-js`)

A structured, hands-on React engineering repository progressing from modern ES6+ JavaScript fundamentals to core React architecture, Hooks, side effects, routing, state management, performance optimization, and automated testing—organized as an 8-week, 56-day feature-based Vite application.

---

## Project Structure

```text
learn-react-js/
├── public/                             # Static public assets
├── src/
│   ├── App/                            # Root application shell & routing setup
│   ├── assets/                         # Images, icons, and media assets
│   ├── components/                     # Shared reusable UI components
│   ├── data/                           # Curriculum metadata & dynamic code registry
│   ├── features/                       # 8-week progressive curriculum modules
│   │   ├── Home/                       # Landing dashboard & overall progress tracker
│   │   ├── Weeks/                      # Interactive 7-day checklist & code sandbox view
│   │   ├── week-1-js/                  # ES6+ JavaScript prerequisites
│   │   ├── week-2-core-concepts/       # JSX, components, props, lists, events, forms
│   │   ├── week-3-hooks/               # State, Context, Ref, Effect, Performance & Custom Hooks
│   │   ├── week-4-side-effects/        # Lifecycle sync, cleanup, REST APIs, localStorage, Vite
│   │   ├── week-5-advanced-routing/    # React Router, dynamic params, nested & protected routes
│   │   ├── week-6-state-management/    # Context + useReducer, Zustand, RTK & TanStack Query
│   │   ├── week-7-performance/         # React.memo, virtualization, code splitting & Web Vitals
│   │   └── week-8-testing/             # Vitest, React Testing Library, MSW & Playwright E2E
│   ├── hooks/                          # Shared custom React hooks (useWeekProgress)
│   ├── App.jsx                         # Main App shell & navigation bar
│   ├── App.css                         # Design tokens & component stylesheets
│   └── main.jsx                        # Vite DOM entry point
├── eslint.config.js                    # ESLint configuration
├── index.html                          # HTML entry template
├── package.json                        # Project dependencies & scripts
├── vite.config.js                      # Vite bundler configuration
└── README.md                           # Complete 8-week study guide & architecture reference
```

---

## Quick Start

```powershell
# 1. Clone & install dependencies
git clone https://github.com
cd learn-react-js
npm install

# 2. Start the Vite development server
npm run dev

# 3. Run unit & component test suite
npm run test
```

---

## Curriculum Overview

| Week | Module | Folder | Key Engineering Outcomes |
| :--- | :--- | :--- | :--- |
| **Week 1** | JavaScript Prerequisites (ES6+) | `src/features/week-1-js/` | Block scope, destructuring, spread/rest, immutable array methods, async/await, and ES modules. |
| **Week 2** | Core React Concepts | `src/features/week-2-core-concepts/` | JSX rules, component composition, unidirectional props, reconciliation keys, and controlled forms. |
| **Week 3** | React Hooks Deep Dive | `src/features/week-3-hooks/` | `useState`, `useReducer`, `useContext`, `useRef`, `useEffect`, `useLayoutEffect`, and custom hooks. |
| **Week 4** | Side Effects, APIs & Tooling | `src/features/week-4-side-effects/` | Cleanup functions, `AbortController`, debouncing, `localStorage`, Vite env vars, and Error Boundaries. |
| **Week 5** | Advanced Client-Side Routing | `src/features/week-5-advanced-routing/` | Dynamic params, query strings, nested `<Outlet />` layouts, auth route guards, and data loaders. |
| **Week 6** | Scalable State Management | `src/features/week-6-state-management/` | Split Contexts, Zustand selectors, Redux Toolkit slices, TanStack Query caching, and optimistic UI. |
| **Week 7** | Performance & Code Splitting | `src/features/week-7-performance/` | Profiler diagnostics, `React.memo`, `React.lazy` + `Suspense`, list virtualization, and Web Vitals. |
| **Week 8** | Testing React Applications | `src/features/week-8-testing/` | Vitest, React Testing Library, `userEvent`, MSW network mocking, and Playwright E2E tests. |

---
## Week 1: JavaScript Prerequisites (`src/features/week-1-js`)

### 1. Block Scope & Template Literals
* **Definition:** `let` and `const` declare block-scoped variables (`{}`), replacing function-scoped `var`. Template literals (`` `...` ``) support multi-line text and inline `${expression}` interpolation.
* **Best Practice:** Default to `const` for immutable bindings and use `let` only when reassignment is required.
```javascript
const engineer = "Farhan Ahmed";
let score = 95;
score += 5;

const summary = `Engineer: ${engineer}
Final Score: ${score}/100`;
```

### 2. Arrow Functions, Destructuring, Spread & Rest
* **Definition:** Arrow functions (`=>`) provide concise syntax and lexical `this` binding. Destructuring unpacks object keys or array indices into variables, while `...` either expands (spread) or gathers (rest) elements.
* **Best Practice:** React state updates rely on spread (`{ ...prev, key: newVal }`) to preserve immutability without mutating existing references.
```javascript
const add = (a, b) => a + b;

const user = { id: 1, name: "Farhan", role: "Admin" };
const { name, role: userRole = "Member", ...rest } = user;

const updatedUser = { ...user, role: "Architect" };
const [first, ...others] =;
```

### 3. Immutable Array Transformations (`map`, `filter`, `reduce`)
* **Definition:** `map()` transforms every element into a new array, `filter()` returns a subset matching a predicate, and `reduce()` folds an array into a single accumulated value.
* **Best Practice:** Never mutate state arrays with `.push()` or `.splice()`; always derive new arrays via `.map()` or `.filter()`.
```javascript
const todos = [
  { id: 1, text: "Setup Vite", done: true },
  { id: 2, text: "Build Hooks", done: false },
];

const labels = todos.map((t) => t.text);
const pending = todos.filter((t) => !t.done);
const totalDone = todos.reduce((acc, t) => acc + (t.done ? 1 : 0), 0);
```

### 4. Conditional Logic, Ternary & Nullish Coalescing
* **Definition:** Short-circuit `&&` renders conditionally when truthy, ternary (`? :`) branches between two expressions, and nullish coalescing (`??`) falls back only on `null` or `undefined`.
* **Best Practice:** Prefer `??` over `||` for default values so valid falsy inputs like `0` or `""` are preserved.
```javascript
const count = 0;
const displayCount = count ?? 10;              // 0 (preserved)
const badge = count > 0 ? "Active" : "Empty"; // "Empty"
```

### 5. Async/Await, `fetch()`, Optional Chaining & ES6 Modules
* **Definition:** `async`/`await` handles Promises sequentially, `?.` safely short-circuits nullish property chains, and ES6 `import`/`export` modularizes code across files.
```javascript
export async function loadUser(id) {
  try {
    const res = await fetch(`https://typicode.com{id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data?.company?.name ?? "Independent";
  } catch (err) {
    console.error("Fetch failed:", err);
    return null;
  }
}
```

---
## Week 2: Core React Concepts (`src/features/week-2-core-concepts`)

### 1. JSX Rules & Dynamic Expressions
* **Definition:** JSX is a syntax extension that compiles into React element objects. Tags must close explicitly, attributes use `camelCase` (`className`, `htmlFor`), and sibling nodes require a single parent or Fragment (`<>...</>`).
```jsx
export default function StatusCard({ handle, credits }) {
  return (
    <>
      <div className="card">
        <h3>{handle.toUpperCase()}</h3>
        <p>Status: {credits > 0 ? "Operational" : "Depleted"}</p>
      </div>
    </>
  );
}
```

### 2. Styling Approaches in React
* **Definition:** React supports global CSS stylesheets, camelCase inline style objects (`style={{ padding: "16px" }}`), and locally scoped CSS Modules (`styles.card`) that prevent class-name collisions.
```jsx
import styles from "./Card.module.css";

export function StyledCard({ isActive }) {
  return (
    <div
      className={styles.card}
      style={{ borderColor: isActive ? "#2563eb" : "#e2e8f0" }}
    >
      Scoped Module Styling
    </div>
  );
}
```

### 3. Component Architecture, Props & `children`
* **Definition:** Components are `PascalCase` functions returning JSX. Data flows strictly downward via read-only `props`, while `props.children` enables reusable layout wrapper composition.
```jsx
function CardShell({ title, children }) {
  return (
    <section className="card-shell">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

export default function Dashboard() {
  return (
    <CardShell title="Cluster Telemetry">
      <p>All nodes healthy.</p>
    </CardShell>
  );
}
```

### 4. Dynamic Lists, Reconciliation `key`s & Conditional Rendering
* **Definition:** Lists render via `.map()` with a stable, unique `key` prop on the outer element so React's reconciliation engine tracks insertions, removals, and reorders accurately.
```jsx
export default function IncidentList({ incidents }) {
  return (
    <div>
      {incidents.length > 0 && <span>{incidents.length} Active Alerts</span>}
      <ul>
        {incidents.map((item) => (
          <li key={item.id}>{item.message}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 5. Synthetic Events & Controlled Forms
* **Definition:** Controlled inputs bind `value` and `onChange` to React state as the single source of truth, and form handlers call `e.preventDefault()` to prevent full-page reloads.
```jsx
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

---
## Week 3: React Hooks Deep Dive (`src/features/week-3-hooks`)

### 1. State Hooks (`useState`, `useReducer`)
* **Definition:** `useState` stores reactive component state. `useReducer` centralizes complex multi-action transitions via `(state, action) => newState`.
```jsx
import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    default:
      return state;
  }
};

export function CounterExample() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <button onClick={() => dispatch({ type: "increment" })}>
      Count: {state.count}
    </button>
  );
}
```

### 2. Context & Ref Hooks (`useContext`, `useRef`, `useImperativeHandle`)
* **Definition:** `useContext` consumes shared provider state without prop drilling, `useRef` persists mutable values or DOM references across renders, and `useImperativeHandle` exposes a controlled API on `forwardRef` components.
```jsx
import { createContext, useContext, useRef } from "react";

const ThemeContext = createContext("dark");

export function FocusPanel() {
  const theme = useContext(ThemeContext);
  const inputRef = useRef(null);

  return (
    <div className={theme}>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus Input</button>
    </div>
  );
}
```

### 3. Effect Hooks (`useEffect`, `useLayoutEffect`, `useInsertionEffect`)
* **Definition:** `useEffect` runs side effects asynchronously after browser paint (network requests, subscriptions); `useLayoutEffect` runs synchronously before paint for DOM measurements without visual flicker; `useInsertionEffect` injects dynamic CSS-in-JS styles before layout reads.

### 4. Performance & Utility Hooks (`useMemo`, `useCallback`, `useTransition`, `useDeferredValue`, `useId`)
* **Definition:** `useMemo` caches expensive derived values, `useCallback` stabilizes function references for memoized children, `useTransition`/`useDeferredValue` keep typing responsive during heavy renders, and `useId` generates SSR-safe accessibility IDs.
```jsx
import { useMemo, useCallback, useId } from "react";

export function ComputedList({ items, onSelect }) {
  const id = useId();
  const total = useMemo(() => items.reduce((sum, n) => sum + n, 0), [items]);
  const handleSelect = useCallback((item) => onSelect(item), [onSelect]);

  return (
    <div id={id} onClick={() => handleSelect(total)}>
      Total: {total}
    </div>
  );
}
```

### 5. Custom Hooks (`useFetchData`, `useOnlineStatus`)
* **Definition:** Custom Hooks extract reusable stateful logic into `use*`-prefixed functions with isolated state per calling component.
```jsx
import { useState, useEffect } from "react";

export function useFetchData(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then(setData)
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });
    return () => controller.abort();
  }, [url]);

  return data;
}
```

---

## Week 4: Side Effects, APIs & Tooling (`src/features/week-4-side-effects`)

### 1. Dependency Array Rules & Cleanup Functions
* **Definition:** `[]` runs once on mount, `[dep]` re-runs when `dep` changes, and returning a cleanup function clears timers, sockets, and `window` listeners on unmount.
```jsx
import { useState, useEffect } from "react";

export default function ViewportWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return <p>Viewport: {width}px</p>;
}
```

### 2. Async REST API Integration & Race Condition Control
* **Definition:** Define an inner `async` function inside `useEffect` (since effect callbacks cannot directly return a Promise) and attach an `AbortController` to cancel stale requests when dependencies change rapidly.
```jsx
import { useState, useEffect } from "react";

export function UserSearch({ query }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      try {
        const res = await fetch(`/api/users?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(fetchUsers, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return loading ? <p>Searching...</p> : <p>Found: {results.length}</p>;
}
```

### 3. Client-Side Persistence (`localStorage`) & Vite Environment Variables
* **Definition:** Pass an initializer function to `useState(() => ...)` so `localStorage` is read once on mount, and expose client environment variables via `import.meta.env.VITE_*`.
```jsx
import { useState, useEffect } from "react";

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") ?? "light");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
      Theme: {theme}
    </button>
  );
}
```

### 4. Graceful Fallback UIs with Error Boundaries
* **Definition:** Error Boundaries catch rendering and lifecycle exceptions in child component trees and display a recovery fallback UI instead of crashing the entire application.

---
## Week 5: Advanced Client-Side Routing (`src/features/week-5-advanced-routing`)

### 1. Dynamic Params, Query Strings & Nested Layouts (`<Outlet />`)
* **Definition:** `useParams()` reads dynamic path segments, `useSearchParams()` syncs URL query filters, and `<Outlet />` renders child routes inside persistent layout shells.
```jsx
import { Routes, Route, Outlet, useParams, useSearchParams } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="shell">
      <nav>Sidebar Navigation</nav>
      <main><Outlet /></main>
    </div>
  );
}

function ModuleDetail() {
  const { moduleId } = useParams();
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") ?? "theory";
  return <h2>Module: {moduleId} ({tab})</h2>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/modules" element={<DashboardLayout />}>
        <Route path=":moduleId" element={<ModuleDetail />} />
      </Route>
    </Routes>
  );
}
```

### 2. Protected Auth Route Guards & Programmatic Redirects
* **Definition:** Route guards wrap private views and redirect unauthenticated users while preserving their intended destination in `location.state`.
```jsx
import { Navigate, useLocation } from "react-router-dom";

export function ProtectedRoute({ isAuthenticated, children }) {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}
```

### 3. Data Routers, Loaders & Scoped Error Elements
* **Definition:** Data routers (`createBrowserRouter`) prefetch route data in parallel via `loader` functions (`useLoaderData()`), handle mutations via `action` handlers, and isolate route failures with scoped `errorElement` boundaries.

---

## Week 6: Scalable State Management (`src/features/week-6-state-management`)

### 1. Selector-Based Client Stores (`Zustand` & `Redux Toolkit`)
* **Definition:** External stores allow components to subscribe to atomic state slices (`useStore((s) => s.count)`), preventing unrelated state updates from re-rendering the entire tree.
```javascript
import { create } from "zustand";

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product) =>
    set((state) => ({ items: [...state.items, product] })),
  clearCart: () => set({ items: [] }),
}));
```

### 2. Server State Caching, Mutations & Optimistic UI (`TanStack Query`)
* **Definition:** Server state is cached by `queryKey`, deduplicated across components, and invalidated automatically after mutations succeed.
```jsx
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function TodoManager() {
  const queryClient = useQueryClient();
  const { data: todos = [], isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: () => fetch("/api/todos").then((r) => r.json()),
  });

  const addTodo = useMutation({
    mutationFn: (newTodo) =>
      fetch("/api/todos", { method: "POST", body: JSON.stringify(newTodo) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  if (isLoading) return <p>Loading...</p>;
  return (
    <button onClick={() => addTodo.mutate({ title: "Ship v1" })}>
      Add ({todos.length})
    </button>
  );
}
```

---
## Week 7: Performance Optimization & Code Splitting (`src/features/week-7-performance`)

### 1. Memoization & Referential Stability
* **Definition:** `React.memo` skips re-renders when props are shallowly equal; pair it with `useMemo` and `useCallback` only after verifying bottlenecks with React DevTools Profiler.
```jsx
import { memo, useMemo, useCallback, useState } from "react";

const ExpensiveChart = memo(function ExpensiveChart({ points, onPointClick }) {
  return <div onClick={() => onPointClick(points)}>Points: {points.length}</div>;
});

export function AnalyticsView({ rawData }) {
  const [selected, setSelected] = useState(null);
  const processed = useMemo(() => rawData.filter((d) => d.valid), [rawData]);
  const handleSelect = useCallback((pt) => setSelected(pt), []);

  return <ExpensiveChart points={processed} onPointClick={handleSelect} />;
}
```

### 2. Route-Based Code Splitting (`React.lazy` & `Suspense`)
* **Definition:** Dynamic `import()` splits heavy routes into separate bundle chunks loaded on demand inside a `<Suspense>` boundary.
```jsx
import { lazy, Suspense } from "react";

const AdminReports = lazy(() => import("./AdminReports"));

export function ReportsContainer() {
  return (
    <Suspense fallback={<div className="spinner">Loading report bundle...</div>}>
      <AdminReports />
    </Suspense>
  );
}
```

### 3. List Virtualization & Core Web Vitals
* **Virtualization:** Window large 10,000+ row tables with `@tanstack/react-virtual` so only visible viewport rows are mounted in the DOM.
* **Web Vitals:** Track and optimize **LCP** (Largest Contentful Paint), **INP** (Interaction to Next Paint), and **CLS** (Cumulative Layout Shift).

---

## Week 8: Testing React Applications (`src/features/week-8-testing`)

### 1. Component & Interaction Testing (`Vitest` + `React Testing Library`)
* **Definition:** Query elements by accessible roles and labels (`getByRole`, `getByLabelText`) and simulate real user events with `userEvent.setup()`.
```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

describe("Counter Component", () => {
  it("increments count when clicked by user", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const button = screen.getByRole("button", { name: /increment/i });
    await user.click(button);

    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
  });
});
```

### 2. Network Mocking (`MSW`) & End-to-End Testing (`Playwright`)
* **Integration Tests:** Use Mock Service Worker (`MSW`) to intercept `fetch` requests at the network layer without mocking internal hooks.
* **E2E Smoke Tests:** Use Playwright to verify critical multi-page journeys, `localStorage` persistence, and accessibility compliance in real browsers.

---
