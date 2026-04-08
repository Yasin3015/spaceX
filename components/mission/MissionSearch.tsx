"use client";

import { useMissionFilterStore } from "@/store/mission-filters-store";
import { FiSearch } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";

export function MissionSearch() {
  const searchInput = useMissionFilterStore((s) => s.searchInput);
  const setSearchInput = useMissionFilterStore((s) => s.setSearchInput);

  return (
    <div className="relative w-full min-w-0 sm:w-72">
      <label htmlFor="mission-search" className="sr-only">
        Search missions by name
      </label>
      <input
        id="mission-search"
        type="search"
        autoComplete="off"
        placeholder="Search missions…"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="w-full rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-3 pl-11 text-sm font-medium text-slate-100 shadow-sm outline-none ring-cyan-500/20 transition-all duration-200 placeholder:font-normal placeholder:text-slate-500 focus:border-cyan-500/60 focus:ring-4"
      />
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors" aria-hidden>
        <AppIcon icon={FiSearch} className="h-4.5 w-4.5" />
      </span>
    </div>
  );
}
