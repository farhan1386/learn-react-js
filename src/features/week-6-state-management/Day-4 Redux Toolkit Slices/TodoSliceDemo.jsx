// Pattern: Redux Toolkit createSlice with Immer Immutable Syntax
// Install: npm install @reduxjs/toolkit react-redux

import { useState } from "react";

// Example RTK Slice Definition:
// const todoSlice = createSlice({
//   name: "todos",
//   initialState: [{ id: 1, text: "Configure RTK Store", completed: true }],
//   reducers: {
//     todoAdded(state, action) {
//       state.push({ id: Date.now(), text: action.payload, completed: false });
//     },
//     todoToggled(state, action) {
//       const todo = state.find((t) => t.id === action.payload);
//       if (todo) todo.completed = !todo.completed;
//     },
//   },
// });

export default function TodoSliceDemo() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Configure RTK Store", completed: true },
    { id: 2, text: "Write pure slice reducers", completed: false },
  ]);
  const [text, setText] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }]);
    setText("");
  };

  return (
    <div className="demo-card">
      <h3>Redux Toolkit Slice Pattern</h3>
      <form onSubmit={addTodo} style={{ display: "flex", gap: "8px" }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task..." />
        <button type="submit">Dispatch Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li
            key={t.id}
            onClick={() =>
              setTodos((prev) =>
                prev.map((item) => (item.id === t.id ? { ...item, completed: !item.completed } : item))
              )
            }
            style={{ cursor: "pointer", textDecoration: t.completed ? "line-through" : "none" }}
          >
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}