import type { SpaceXLaunch } from "@/types/launch";
import type { MissionFilter } from "@/store/mission-filters-store";

/**
 * Pure filter helpers — easy to unit test and reuse on server or client.
 */
export function matchesMissionFilter(
  launch: SpaceXLaunch,
  filter: MissionFilter,
): boolean {
  switch (filter) {
    case "all":
      return true;
    case "upcoming":
      return launch.upcoming === true;
    case "past":
      return launch.upcoming === false;
    case "successful":
      return launch.success === true;
    case "failed":
      return launch.upcoming === false && launch.success === false;
    default:
      return true;
  }
}

export function matchesSearch(launch: SpaceXLaunch, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return launch.name.toLowerCase().includes(q);
}

export function filterLaunches(
  launches: SpaceXLaunch[],
  filter: MissionFilter,
  searchQuery: string,
): SpaceXLaunch[] {
  return launches.filter(
    (l) => matchesMissionFilter(l, filter) && matchesSearch(l, searchQuery),
  );
}
