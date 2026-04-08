import Link from "next/link";
import { memo } from "react";
import type { SpaceXLaunch } from "@/types/launch";
import { formatLaunchDate } from "@/utils/format-date";
import { getLaunchDisplayStatus } from "@/utils/launch-status";
import { StatusBadge } from "@/components/ui/StatusBadge";

const MissionTableRow = memo(function MissionTableRow({
  launch,
}: {
  launch: SpaceXLaunch;
}) {
  const status = getLaunchDisplayStatus(launch);
  return (
    <tr className="border-b border-slate-800/80 transition-colors duration-150 hover:bg-cyan-950/20">
      <td className="px-4 py-3.5">
        <Link
          href={`/launch/${launch.id}`}
          className="font-semibold text-slate-100 transition-colors hover:text-cyan-300"
        >
          {launch.name}
        </Link>
      </td>
      <td className="hidden px-4 py-3.5 text-sm text-slate-400 tabular-nums sm:table-cell">
        {formatLaunchDate(launch.date_utc)}
      </td>
      <td className="px-4 py-3.5">
        <StatusBadge status={status} />
      </td>
      <td className="hidden px-4 py-3.5 text-right text-sm font-mono tabular-nums text-slate-300 md:table-cell">
        #{launch.flight_number}
      </td>
    </tr>
  );
});

export const MissionTable = memo(function MissionTable({
  launches,
}: {
  launches: SpaceXLaunch[];
}) {
  return (
    <div className="motion-safe:animate-mission-fade-in">
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700/70 bg-slate-900/55">
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Mission
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:table-cell"
                >
                  Date
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400 md:table-cell"
                >
                  Flight
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {launches.map((launch) => (
                <MissionTableRow key={launch.id} launch={launch} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});
