import { useState, useEffect } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then(setUser)
      .catch((err) => setError(err.message));
  }, [userId]);

  if (error) return <p role="alert">{error}</p>;
  if (!user) return <p>Loading profile...</p>;
  return <h2>{user.name} — {user.role}</h2>;
}

describe("UserProfile Async Fetch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders user details after successful API response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({ name: "Farhan Ahmed", role: "Frontend Architect" }),
    });

    render(<UserProfile userId="42" />);
    expect(screen.getByText(/loading profile/i)).toBeInTheDocument();

    const heading = await screen.findByRole("heading", {
      name: /farhan ahmed — frontend architect/i,
    });
    expect(heading).toBeInTheDocument();
  });
});