"use client";

import type { SpaceXLaunch } from "@/types/launch";
import { FiDownload } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";
import { exportLaunchesAsCsv } from "@/utils/export-launches";

export function MissionExportButton({ launches }: { launches: SpaceXLaunch[] }) {
  const disabled = launches.length === 0;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => exportLaunchesAsCsv(launches)}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/70 px-3 py-3 text-sm font-semibold text-slate-100 shadow-md transition-all hover:border-cyan-400/70 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      title="Export filtered missions as CSV"
    >
      <AppIcon icon={FiDownload} className="h-4 w-4" />
      Export Data
    </button>
  );
}
