"use client";

import { useEffect, useState } from "react";
import { StartupLoader } from "@/components/ui/StartupLoader";

const STORAGE_KEY = "aerospace_has_visited";
const STARTUP_INTRO_MS = 1800;

export function StartupGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (ready) return;

    const id = window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in privacy modes.
      }
      setReady(true);
    }, STARTUP_INTRO_MS);

    return () => window.clearTimeout(id);
  }, [ready]);

  if (!ready) {
    return (
      <div className="fixed inset-0 z-9999 h-screen w-screen">
        <StartupLoader />
      </div>
    );
  }

  return <>{children}</>;
}
