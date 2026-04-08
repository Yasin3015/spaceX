import type { SpaceXLaunch } from "@/types/launch";

const BASE_URL = "https://api.spacexdata.com/v4";

/** Shared fetch options: cache on the server for ISR-style freshness without hammering the API. */
const serverCache = { next: { revalidate: 3600 } } as const;

/**
 * Unified API layer: all SpaceX calls go through here so error handling and URLs stay consistent.
 */
export async function fetchLaunches(): Promise<SpaceXLaunch[]> {
  const res = await fetch(`${BASE_URL}/launches`, serverCache);

  if (!res.ok) {
    throw new Error(`Unable to load launches (${res.status})`);
  }

  const data: unknown = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid launches response");
  }

  return data as SpaceXLaunch[];
}

export async function fetchLaunchById(id: string): Promise<SpaceXLaunch | null> {
  const res = await fetch(`${BASE_URL}/launches/${encodeURIComponent(id)}`, serverCache);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Unable to load launch (${res.status})`);
  }

  return (await res.json()) as SpaceXLaunch;
}
