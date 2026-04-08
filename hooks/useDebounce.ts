import { useEffect, useState } from "react";

/**
 * Returns the latest `value` after it has stayed unchanged for `delayMs`.
 * Useful for search and other high-frequency inputs so downstream filters stay cheap.
 */
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
