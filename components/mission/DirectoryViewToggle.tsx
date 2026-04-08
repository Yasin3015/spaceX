"use client";

import { memo } from "react";
import { HiOutlineTableCells, HiOutlineViewColumns } from "react-icons/hi2";
import { AppIcon } from "@/components/ui/AppIcon";
import type { DirectoryView } from "@/store/mission-filters-store";
import { useMissionFilterStore } from "@/store/mission-filters-store";

const OPTIONS: { id: DirectoryView; label: string; hint: string }[] = [
  { id: "grid", label: "Cards", hint: "Grid cards view" },
  { id: "table", label: "Table", hint: "Table view" },
];

/**
 * Accessible two-option control for directory layout (persisted in Zustand).
 */
export const DirectoryViewToggle = memo(function DirectoryViewToggle() {
  const view = useMissionFilterStore((s) => s.directoryView);
  const setView = useMissionFilterStore((s) => s.setDirectoryView);

  return (
    <div
      className="inline-flex rounded-xl border border-slate-600/80 bg-slate-900/70 p-1 shadow-inner"
      role="group"
      aria-label="Directory view"
    >
      {OPTIONS.map(({ id, label, hint }) => {
        const active = view === id;
        return (
          <button
            key={id}
            type="button"
            title={hint}
            aria-pressed={active}
            onClick={() => setView(id)}
            className={`relative rounded-lg p-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
              active
                ? "bg-slate-800 text-cyan-300 shadow-sm"
                : "text-slate-400 hover:text-slate-100"
            } `}
          >
            <AppIcon
              icon={id === "grid" ? HiOutlineViewColumns : HiOutlineTableCells}
              className="h-4 w-4"
            />
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
});
