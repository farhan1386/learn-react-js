import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

function Greeting({ name = "Engineer" }) {
  return <h1>Welcome back, {name}!</h1>;
}

describe("Greeting Component", () => {
  it("renders accessible heading with provided user name", () => {
    render(<Greeting name="Farhan" />);
    const heading = screen.getByRole("heading", { name: /welcome back, farhan!/i });
    expect(heading).toBeInTheDocument();
  });

  it("falls back to default greeting when name prop is omitted", () => {
    render(<Greeting />);
    expect(screen.getByText("Welcome back, Engineer!")).toBeInTheDocument();
  });
});