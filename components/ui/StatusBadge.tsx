import { memo } from "react";
import type { DisplayStatus } from "@/utils/launch-status";

const badgeStyles: Record<DisplayStatus, string> = {
  Upcoming:
    "bg-amber-500/15 text-amber-200 ring-amber-400/20",
  Success:
    "bg-emerald-500/15 text-emerald-200 ring-emerald-400/20",
  Failed:
    "bg-rose-500/15 text-rose-200 ring-rose-400/20",
  Unknown:
    "bg-slate-700/60 text-slate-100 ring-slate-500/30",
};

export const StatusBadge = memo(function StatusBadge({
  status,
  className = "",
}: {
  status: DisplayStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset transition-colors ${badgeStyles[status]} ${className}`}
    >
      {status}
    </span>
  );
});
