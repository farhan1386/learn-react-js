import { useState, useEffect } from "react";

// Pattern: Query Key Caching & Background Refetching (TanStack Query)
const queryCache = new Map();

export default function CachedPostsQuery() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [fromCache, setFromCache] = useState(false);

  useEffect(() => {
    const cacheKey = `posts-page-${page}`;
    if (queryCache.has(cacheKey)) {
      setPosts(queryCache.get(cacheKey));
      setFromCache(true);
      return;
    }

    setFromCache(false);
    fetch(`https://typicode.com{page}&_limit=3`)
      .then((r) => r.json())
      .then((data) => {
        queryCache.set(cacheKey, data);
        setPosts(data);
      });
  }, [page]);

  return (
    <div className="demo-card">
      <h3>Query Key Cache: ["posts", {page}] {fromCache ? "(Cache Hit ⚡)" : "(Network 🌐)"}</h3>
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <button onClick={() => setPage(1)}>Page 1</button>
        <button onClick={() => setPage(2)}>Page 2</button>
      </div>
      <ul>
        {posts.map((p) => <li key={p.id}>{p.title}</li>)}
      </ul>
    </div>
  );
}