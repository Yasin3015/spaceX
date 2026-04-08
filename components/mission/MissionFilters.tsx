"use client";

import { useCallback, useRef } from "react";
import type { MissionFilter } from "@/store/mission-filters-store";
import { useMissionFilterStore } from "@/store/mission-filters-store";

const FILTERS: { id: MissionFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "successful", label: "Successful" },
  { id: "failed", label: "Failed" },
];

export function MissionFilters() {
  const filter = useMissionFilterStore((s) => s.filter);
  const setFilter = useMissionFilterStore((s) => s.setFilter);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = useCallback((index: number) => {
    tabRefs.current[index]?.focus();
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        focusTab(Math.min(index + 1, FILTERS.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        focusTab(Math.max(index - 1, 0));
      } else if (e.key === "Home") {
        e.preventDefault();
        focusTab(0);
      } else if (e.key === "End") {
        e.preventDefault();
        focusTab(FILTERS.length - 1);
      }
    },
    [focusTab],
  );

  return (
    <div className="w-full overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div
        className="inline-flex min-w-max rounded-2xl border border-slate-700/80 bg-slate-900/65 p-1.5 shadow-inner"
        role="tablist"
        aria-label="Filter missions by status"
      >
        {FILTERS.map(({ id, label }, index) => {
          const active = filter === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`mission-tab-${id}`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => setFilter(id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={`relative rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:px-4 ${
                active
                  ? "scale-[1.02] bg-slate-800 text-cyan-300 shadow-md"
                  : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"
              } `}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
