"use client";

import { useEffect } from "react";
import { ApiErrorFallback } from "@/components/error/ApiErrorFallback";

export default function LaunchError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ApiErrorFallback
      message={
        error.message ||
        "Could not load this mission. It may be a temporary API issue."
      }
      onRetry={reset}
    />
  );
}
