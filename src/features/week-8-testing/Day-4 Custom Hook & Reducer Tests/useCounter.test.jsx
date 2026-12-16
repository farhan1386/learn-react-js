import { useState, useCallback } from "react";
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = useCallback(() => setCount((c) => c + 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  return { count, increment, reset };
}

describe("useCounter Custom Hook", () => {
  it("increments and resets count cleanly", () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);

    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(11);

    act(() => {
      result.current.reset();
    });
    expect(result.current.count).toBe(10);
  });
});