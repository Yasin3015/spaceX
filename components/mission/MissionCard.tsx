import Link from "next/link";
import { memo } from "react";
import type { SpaceXLaunch } from "@/types/launch";
import { formatLaunchDate } from "@/utils/format-date";
import { getLaunchDisplayStatus } from "@/utils/launch-status";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const MissionCard = memo(function MissionCard({
  launch,
}: {
  launch: SpaceXLaunch;
}) {
  const status = getLaunchDisplayStatus(launch);

  return (
    <Link
      href={`/launch/${launch.id}`}
      className="glass-panel group/card motion-safe:animate-mission-card-in flex h-full flex-col rounded-2xl p-5 ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-lg hover:ring-cyan-500/10"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="line-clamp-2 text-base font-bold leading-snug text-slate-100 transition-colors duration-200 group-hover/card:text-cyan-300 sm:text-lg">
            {launch.name}
          </h2>
          <p className="mt-2 font-mono text-xs font-medium text-slate-400">
            Flight #{launch.flight_number}
          </p>
        </div>
        <StatusBadge status={status} className="mt-0.5" />
      </div>
      <div className="mt-5 border-t border-slate-700/80 pt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Launch (UTC)
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-200">
          {formatLaunchDate(launch.date_utc)}
        </p>
      </div>
    </Link>
  );
});
