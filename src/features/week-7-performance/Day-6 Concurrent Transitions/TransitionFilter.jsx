import { useState, useTransition } from "react";

const ITEMS = Array.from({ length: 3000 }, (_, i) => `React Performance Pattern #${i + 1}`);

export default function TransitionFilter() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(ITEMS.slice(0, 20));
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    startTransition(() => {
      const matches = ITEMS.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 20);
      setFiltered(matches);
    });
  };

  return (
    <div className="demo-card">
      <h3>Non-Blocking Input with useTransition</h3>
      <input
        value={query}
        onChange={handleSearch}
        placeholder="Filter 3,000 items..."
      />
      {isPending && <span style={{ marginLeft: "8px" }}>Updating list...</span>}
      <ul>
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}