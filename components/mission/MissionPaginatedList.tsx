"use client";

import { useMemo, useState } from "react";
import type { SpaceXLaunch } from "@/types/launch";
import { useMissionFilterStore } from "@/store/mission-filters-store";
import { Pagination } from "@/components/ui/Pagination";
import { MissionCards } from "@/components/mission/MissionCards";
import { MissionEmptyState } from "@/components/mission/MissionEmptyState";
import { MissionTable } from "@/components/mission/MissionTable";

const PAGE_SIZE = 12;

export function MissionPaginatedList({
  filteredLaunches,
}: {
  filteredLaunches: SpaceXLaunch[];
}) {
  const directoryView = useMissionFilterStore((s) => s.directoryView);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(filteredLaunches.length / PAGE_SIZE));

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredLaunches.slice(start, start + PAGE_SIZE);
  }, [filteredLaunches, page]);

  if (filteredLaunches.length === 0) {
    return <MissionEmptyState />;
  }

  return (
    <>
      <p className="mb-5 text-sm font-medium text-slate-400">
        Showing{" "}
        <span className="tabular-nums text-slate-100">
          {(page - 1) * PAGE_SIZE + 1}
        </span>
        {" – "}
        <span className="tabular-nums text-slate-100">
          {Math.min(page * PAGE_SIZE, filteredLaunches.length)}
        </span>
        <span className="text-slate-500"> of </span>
        <span className="tabular-nums font-semibold text-cyan-400">
          {filteredLaunches.length}
        </span>
        <span className="text-slate-500"> missions</span>
      </p>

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
