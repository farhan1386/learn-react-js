import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";

function ToggleSwitch() {
  const [enabled, setEnabled] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={() => setEnabled((prev) => !prev)}
    >
      {enabled ? "Notifications: ON" : "Notifications: OFF"}
    </button>
  );
}

describe("ToggleSwitch Interaction", () => {
  it("toggles aria-pressed and button label on user click", async () => {
    const user = userEvent.setup();
    render(<ToggleSwitch />);

    const button = screen.getByRole("button", { name: /notifications: off/i });
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveTextContent("Notifications: ON");
  });
});