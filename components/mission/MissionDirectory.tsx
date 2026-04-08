"use client";

import type { SpaceXLaunch } from "@/types/launch";
import { useDebouncedMissionSearch } from "@/hooks/useDebouncedMissionSearch";
import { useFilteredLaunches } from "@/hooks/useFilteredLaunches";
import { useMissionFilterStore } from "@/store/mission-filters-store";
import { DirectoryViewToggle } from "@/components/mission/DirectoryViewToggle";
import { MissionExportButton } from "@/components/mission/MissionExportButton";
import { MissionFilters } from "@/components/mission/MissionFilters";
import { MissionPaginatedList } from "@/components/mission/MissionPaginatedList";
import { MissionSearch } from "@/components/mission/MissionSearch";

interface MissionDirectoryProps {
  launches: SpaceXLaunch[];
}

export function MissionDirectory({ launches }: MissionDirectoryProps) {
  const filter = useMissionFilterStore((s) => s.filter);
  const debouncedSearch = useDebouncedMissionSearch();
  const filteredLaunches = useFilteredLaunches(launches, debouncedSearch);

  return (
    <section className="motion-safe:animate-section-in">
      <div className="glass-panel mb-6 flex flex-wrap items-center gap-3 rounded-2xl p-3 sm:p-4">
        <div className="min-w-0 flex-1">
          <MissionFilters />
        </div>
        <MissionSearch />
        <DirectoryViewToggle />
        <MissionExportButton launches={filteredLaunches} />
      </div>

      <MissionPaginatedList
        key={`${filter}-${debouncedSearch}`}
        filteredLaunches={filteredLaunches}
      />
    </section>
  );
}
