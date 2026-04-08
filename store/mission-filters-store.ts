import { create } from "zustand";

/** Filter tabs aligned with mission lifecycle and outcome. */
export type MissionFilter =
  | "all"
  | "upcoming"
  | "past"
  | "successful"
  | "failed";

export type DirectoryView = "grid" | "table";

interface MissionFilterState {
  filter: MissionFilter;
  /** Live search box value; pair with `useDebouncedMissionSearch` for filtering. */
  searchInput: string;
  directoryView: DirectoryView;
  setFilter: (filter: MissionFilter) => void;
  setSearchInput: (value: string) => void;
  setDirectoryView: (view: DirectoryView) => void;
}

/**
 * Global UI state only: filters, search text, and directory layout.
 * Launch data lives in React props from the server — avoids duplicating large payloads in the store.
 */
export const useMissionFilterStore = create<MissionFilterState>((set) => ({
  filter: "all",
  searchInput: "",
  directoryView: "grid",
  setFilter: (filter) => set({ filter }),
  setSearchInput: (searchInput) => set({ searchInput }),
  setDirectoryView: (directoryView) => set({ directoryView }),
}));
