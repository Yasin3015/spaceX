import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-6xl font-bold text-slate-600">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-slate-100">
        Mission not found
      </h1>
      <p className="mt-2 max-w-md text-slate-400">
        This launch ID does not exist or was removed from the catalog.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-cyan-500"
      >
        Return home
      </Link>
    </div>
  );
}
