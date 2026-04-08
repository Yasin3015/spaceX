"use client";

import { useEffect } from "react";
import { ApiErrorFallback } from "@/components/error/ApiErrorFallback";

export default function Error({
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
        "We couldn’t load mission data. Check your connection and try again."
      }
      onRetry={reset}
    />
  );
}
