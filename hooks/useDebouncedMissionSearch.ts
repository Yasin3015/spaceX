import { useDebounce } from "@/hooks/useDebounce";
import { useMissionFilterStore } from "@/store/mission-filters-store";

/** Keep in sync with UX expectations (responsive without excessive filter churn). */
export const MISSION_SEARCH_DEBOUNCE_MS = 400;

/**
 * One debounced pipeline for the directory: subscribe to store input, return value for filters & pagination keys.
 */
export function useDebouncedMissionSearch(): string {
  const searchInput = useMissionFilterStore((s) => s.searchInput);
  return useDebounce(searchInput, MISSION_SEARCH_DEBOUNCE_MS);
}
