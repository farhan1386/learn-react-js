import { useState, useEffect } from "react";

// Pattern: Async Lifecycle States (idle -> loading -> succeeded | failed)
export default function AsyncUsersThunk() {
  const [status, setStatus] = useState("idle");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    fetch("https://typicode.com")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setUsers(data);
          setStatus("succeeded");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setStatus("failed");
        }
      });

    return () => { active = false; };
  }, []);

  if (status === "loading") return <p>Dispatching fetchUsers/pending...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div className="demo-card">
      <h3>Async Thunk Lifecycle ({status})</h3>
      <ul>
        {users.map((u) => <li key={u.id}>{u.name} ({u.email})</li>)}
      </ul>
    </div>
  );
}