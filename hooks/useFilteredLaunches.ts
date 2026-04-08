"use client";

import { useMemo } from "react";
import type { SpaceXLaunch } from "@/types/launch";
import { useMissionFilterStore } from "@/store/mission-filters-store";
import { filterLaunches } from "@/utils/launch-filters";

/**
 * `debouncedSearch` should come from a single `useDebouncedMissionSearch()` call
 * in the parent so only one debounce timer runs for the directory.
 */
export function useFilteredLaunches(
  launches: SpaceXLaunch[],
  debouncedSearch: string,
): SpaceXLaunch[] {
  const filter = useMissionFilterStore((s) => s.filter);

  return useMemo(
    () => filterLaunches(launches, filter, debouncedSearch),
    [launches, filter, debouncedSearch],
  );
}
