import type { SpaceXLaunch } from "@/types/launch";

export type DisplayStatus = "Upcoming" | "Success" | "Failed" | "Unknown";

/** Human-readable status for cards, tables, and detail headers. */
export function getLaunchDisplayStatus(launch: SpaceXLaunch): DisplayStatus {
  if (launch.upcoming) return "Upcoming";
  if (launch.success === true) return "Success";
  if (launch.success === false) return "Failed";
  return "Unknown";
}
