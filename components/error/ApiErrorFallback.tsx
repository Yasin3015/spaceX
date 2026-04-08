import Link from "next/link";
import { FiAlertTriangle } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";

interface ApiErrorFallbackProps {
  message?: string;
  onRetry?: () => void;
}

/**
 * Recoverable UI when server data fetching fails.
 * It is used inside error boundaries and catch routes.
 */
export function ApiErrorFallback({
  message = "We couldn’t load mission data from SpaceX. Please try again.",
  onRetry,
}: ApiErrorFallbackProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md rounded-2xl border border-rose-900/50 bg-rose-950/35 px-8 py-10">
        <p className="text-4xl text-rose-500" aria-hidden>
          <AppIcon icon={FiAlertTriangle} className="h-10 w-10" />
        </p>
        <h1 className="mt-4 text-xl font-semibold text-slate-100">
          Something went wrong
        </h1>
        <p className="mt-2 text-slate-400">{message}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex rounded-xl border border-slate-600 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-100 shadow-sm transition hover:bg-slate-800"
            >
              Try again
            </button>
          )}
          <Link
            href="/"
            className="inline-flex rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-cyan-500"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
