import { useState } from "react";

export default function OptimisticLikes() {
  const [likes, setLikes] = useState(24);
  const [liked, setLiked] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const handleToggleLike = async () => {
    const prevLikes = likes;
    const prevLiked = liked;

    // 1. Optimistically update UI immediately
    setLiked(!prevLiked);
    setLikes(prevLiked ? prevLikes - 1 : prevLikes + 1);
    setSyncing(true);

    try {
      // 2. Simulate server mutation
      await new Promise((resolve) => setTimeout(resolve, 600));
    } catch {
      // 3. Roll back snapshot on failure
      setLiked(prevLiked);
      setLikes(prevLikes);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="demo-card">
      <h3>Optimistic Mutation with Rollback</h3>
      <button onClick={handleToggleLike}>
        {liked ? "❤️ Liked" : "🤍 Like"} ({likes})
      </button>
      {syncing && <span style={{ marginLeft: "10px", fontSize: "0.85rem" }}>Syncing...</span>}
    </div>
  );
}