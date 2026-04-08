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
      <td className="whitespace-nowrap px-4 py-3.5 text-sm font-mono tabular-nums text-slate-300">
        #{launch.flight_number}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <Link
          href={`/launch/${launch.id}`}
          className="font-semibold text-slate-100 transition-colors hover:text-cyan-300"
        >
          {launch.name}
        </Link>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-slate-400">
        {formatLaunchDate(launch.date_utc)}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <StatusBadge status={status} />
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
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="whitespace-nowrap">
              <tr className="border-b border-slate-700/70 bg-slate-900/55">
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Launch No.
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Mission
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Date
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Status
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
