"use client";

import { useMemo, useState } from "react";
import type { SpaceXLaunch } from "@/types/launch";
import { useMissionFilterStore } from "@/store/mission-filters-store";
import { Pagination } from "@/components/ui/Pagination";
import { MissionCards } from "@/components/mission/MissionCards";
import { MissionEmptyState } from "@/components/mission/MissionEmptyState";
import { MissionTable } from "@/components/mission/MissionTable";

export function MissionPaginatedList({
  filteredLaunches,
}: {
  filteredLaunches: SpaceXLaunch[];
}) {
  const directoryView = useMissionFilterStore((s) => s.directoryView);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const totalPages = Math.max(1, Math.ceil(filteredLaunches.length / pageSize));

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredLaunches.slice(start, start + pageSize);
  }, [filteredLaunches, page, pageSize]);

  if (filteredLaunches.length === 0) {
    return <MissionEmptyState />;
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-400">
          Showing{" "}
          <span className="tabular-nums text-slate-100">
            {(page - 1) * pageSize + 1}
          </span>
          {" – "}
          <span className="tabular-nums text-slate-100">
            {Math.min(page * pageSize, filteredLaunches.length)}
          </span>
          <span className="text-slate-500"> of </span>
          <span className="tabular-nums font-semibold text-cyan-400">
            {filteredLaunches.length}
          </span>
          <span className="text-slate-500"> missions</span>
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="pageSize" className="text-sm font-medium text-slate-400">
            Items per page:
          </label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="rounded-lg border border-slate-700 bg-slate-900/75 py-1.5 pl-3 pr-8 text-sm font-semibold text-slate-200 outline-none transition-all focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          >
            <option value={12}>12</option>
            <option value={24}>24</option>
            <option value={48}>48</option>
            <option value={96}>96</option>
          </select>
        </div>
      </div>

      {directoryView === "grid" ? (
        <MissionCards launches={pageItems} />
      ) : (
        <MissionTable launches={pageItems} />
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={(nextPage) =>
          setPage(Math.min(totalPages, Math.max(1, nextPage)))
        }
      />
    </>
  );
}
