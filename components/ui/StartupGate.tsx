"use client";

import { useLayoutEffect, useState } from "react";
import { StartupLoader } from "@/components/ui/StartupLoader";

const STORAGE_KEY = "aerospace_has_visited";
const STARTUP_INTRO_MS = 1800;

export function StartupGate({ children }: { children: React.ReactNode }) {
  // Always start on the loader so SSR, first paint, and hydration match — no flash of main UI.
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setReady(true);
        return;
      }
    } catch {
      setReady(true);
      return;
    }

    const id = window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in privacy modes.
      }
      setReady(true);
    }, STARTUP_INTRO_MS);

    return () => window.clearTimeout(id);
  }, []);

  if (!ready) {
    return (
      <div className="fixed inset-0 z-[10050] h-screen w-screen">
        <StartupLoader />
      </div>
    );
  }

  return <>{children}</>;
}
