import type { SpaceXLaunch } from "@/types/launch";
import { formatLaunchDate } from "@/utils/format-date";

export function LaunchMetaGrid({ launch }: { launch: SpaceXLaunch }) {
  return (
    <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl border border-slate-700/70 bg-slate-900/45 p-4">
        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Launch date (UTC)
        </dt>
        <dd className="mt-1.5 text-lg font-semibold text-slate-100">
          {formatLaunchDate(launch.date_utc)}
        </dd>
      </div>
      <div className="rounded-xl border border-slate-700/70 bg-slate-900/45 p-4">
        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Mission ID
        </dt>
        <dd className="mt-1.5 break-all font-mono text-sm text-slate-200">
          {launch.id}
        </dd>
      </div>
      <div className="rounded-xl border border-slate-700/70 bg-slate-900/45 p-4">
        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Flight number
        </dt>
        <dd className="mt-1.5 text-lg font-semibold text-slate-100">
          #{launch.flight_number}
        </dd>
      </div>
    </dl>
  );
}
