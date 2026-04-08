"use client";

import { memo, useCallback } from "react";
import { FiCompass } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";
import { useMissionFilterStore } from "@/store/mission-filters-store";

export const MissionEmptyState = memo(function MissionEmptyState() {
  const setFilter = useMissionFilterStore((s) => s.setFilter);
  const setSearchInput = useMissionFilterStore((s) => s.setSearchInput);

  const handleReset = useCallback(() => {
    setFilter("all");
    setSearchInput("");
  }, [setFilter, setSearchInput]);

  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-600/90 bg-linear-to-b from-slate-900/90 to-slate-900/40 px-6 py-16 text-center motion-safe:animate-mission-empty-in"
      role="status"
    >
      <span className="text-cyan-500 drop-shadow-sm" aria-hidden>
        <AppIcon icon={FiCompass} className="h-10 w-10" />
      </span>
      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-100">
        No missions match
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
        Adjust your tabs, clear the search, or reset filters to see the full
        catalog again.
      </p>
      <button
        type="button"
        onClick={handleReset}
        className="mt-8 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-cyan-500 hover:shadow-lg active:scale-[0.98]"
      >
        Reset filters & search
      </button>
    </div>
  );
});
