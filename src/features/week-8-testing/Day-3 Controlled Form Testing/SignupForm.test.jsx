import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

function SignupForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    onSubmit({ email });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email-input">Work Email</label>
      <input
        id="email-input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Create Account</button>
    </form>
  );
}

describe("SignupForm Validation & Submission", () => {
  it("displays an alert when email format is invalid", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    render(<SignupForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/work email/i), "invalid-email");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("submits clean payload when email is valid", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    render(<SignupForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/work email/i), "farhan@example.com");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(handleSubmit).toHaveBeenCalledWith({ email: "farhan@example.com" });
  });
});