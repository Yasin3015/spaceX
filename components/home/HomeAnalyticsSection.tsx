"use client";

import dynamic from "next/dynamic";
import type { SpaceXLaunch } from "@/types/launch";

const LaunchesPerYearChart = dynamic(
  () =>
    import("@/components/analytics/LaunchesPerYearChart").then(
      (m) => m.LaunchesPerYearChart,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-[320px] w-full min-w-0 animate-pulse rounded-xl bg-slate-800/60"
        aria-hidden
      />
    ),
  },
);

/**
 * Client island: `next/dynamic` with `ssr: false` must live in a Client Component (Next.js 16).
 */
export function HomeAnalyticsSection({ launches }: { launches: SpaceXLaunch[] }) {
  return (
    <section className="glass-panel mb-14 rounded-2xl p-6 sm:p-8">
      <h2 className="mb-6 text-lg font-semibold text-white">
        Launches per year
      </h2>
      <LaunchesPerYearChart launches={launches} />
    </section>
  );
}
