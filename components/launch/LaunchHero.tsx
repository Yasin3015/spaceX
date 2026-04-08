import type { SpaceXLaunch } from "@/types/launch";
import type { DisplayStatus } from "@/utils/launch-status";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function LaunchHero({
  launch,
  status,
}: {
  launch: SpaceXLaunch;
  status: DisplayStatus;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-700/70 pb-6">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Flight #{launch.flight_number}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {launch.name}
        </h1>
      </div>
      <StatusBadge status={status} className="px-3 py-1.5 text-sm" />
    </div>
  );
}
