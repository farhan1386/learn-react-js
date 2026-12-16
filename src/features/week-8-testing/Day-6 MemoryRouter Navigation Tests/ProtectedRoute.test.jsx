import { MemoryRouter, Routes, Route, Navigate } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

function ProtectedRoute({ isAllowed, children }) {
  return isAllowed ? children : <Navigate to="/login" replace />;
}

describe("ProtectedRoute Navigation Guard", () => {
  it("redirects unauthenticated users to /login", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<h1>Sign In Page</h1>} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAllowed={false}>
                <h1>Private Dashboard</h1>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: /sign in page/i })).toBeInTheDocument();
  });
});