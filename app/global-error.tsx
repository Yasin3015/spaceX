"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 font-sans text-slate-100">
        <h1 className="text-xl font-semibold">Critical error</h1>
        <p className="mt-2 max-w-md text-center text-slate-400">
          {error.message || "The application failed to render."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-500"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
