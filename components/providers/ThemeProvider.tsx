"use client";

import { useEffect } from "react";

/** Lightweight provider that enforces the single dark design system globally. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Dark-mode only app: enforce `dark` on the root element.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
  }, []);

  return <>{children}</>;
}
