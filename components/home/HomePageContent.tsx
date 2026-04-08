import type { SpaceXLaunch } from "@/types/launch";
import { HomeAnalyticsSection } from "@/components/home/HomeAnalyticsSection";
import { MissionDirectory } from "@/components/mission/MissionDirectory";
import { MissionCardSkeleton } from "@/components/mission/MissionCardSkeleton";

interface HomePageContentProps {
  launches: SpaceXLaunch[];
}

/**
 * Composes analytics + directory. Kept as a server-friendly wrapper around client islands.
 */
export function HomePageContent({ launches }: HomePageContentProps) {
  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-panel mb-10 rounded-2xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Aerospace analytics
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Mission Directory Dashboard
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Launch trends by year and a searchable mission catalog powered by the
          SpaceX public API. Switch between card and table layouts based on how
          you prefer to explore missions.
        </p>
      </div>

      <HomeAnalyticsSection launches={launches} />

      <section className="glass-panel rounded-2xl p-5 sm:p-6">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-white">
          Mission directory
        </h2>
        <MissionDirectory launches={launches} />
      </section>
    </div>
  );
}

/** Skeleton for initial route loading.tsx */
export function HomePageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 h-36 animate-pulse rounded-2xl bg-slate-800/70" />
      <div className="mb-14 h-[400px] animate-pulse rounded-2xl bg-slate-800/50" />
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-slate-800/70" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <MissionCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
