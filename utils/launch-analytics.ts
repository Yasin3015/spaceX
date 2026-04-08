import type { SpaceXLaunch } from "@/types/launch";

export interface LaunchesPerYearPoint {
  year: string;
  count: number;
}

/**
 * Aggregates successful + attempted launches by calendar year (UTC) for charts.
 */
export function computeLaunchesPerYear(launches: SpaceXLaunch[]): LaunchesPerYearPoint[] {
  const map = new Map<number, number>();

  for (const launch of launches) {
    const y = new Date(launch.date_utc).getUTCFullYear();
    if (Number.isNaN(y)) continue;
    map.set(y, (map.get(y) ?? 0) + 1);
  }

  return [...map.entries()]
    .sort(([a], [b]) => a - b)
    .map(([year, count]) => ({
      year: String(year),
      count,
    }));
}
