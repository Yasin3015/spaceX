export default function LaunchLoading() {
  return (
    <div className="mx-auto max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-6 w-32 animate-pulse rounded bg-slate-800" />
      <div className="mt-8 space-y-4 rounded-2xl border border-slate-700/80 bg-slate-900/40 p-8">
        <div className="h-8 w-3/4 animate-pulse rounded bg-slate-800" />
        <div className="h-4 w-full animate-pulse rounded bg-slate-800" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-slate-800" />
        <div className="mt-8 aspect-video animate-pulse rounded-xl bg-slate-800" />
      </div>
    </div>
  );
}
