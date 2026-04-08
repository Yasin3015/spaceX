/**
 * Minimal SpaceX v4 launch shapes used by the dashboard.
 * Full API responses are larger; we only type fields we consume.
 */
export interface SpaceXLaunchLinks {
  webcast?: string | null;
  youtube_id?: string | null;
  article?: string | null;
  wikipedia?: string | null;
}

export interface SpaceXLaunch {
  id: string;
  name: string;
  flight_number: number;
  date_utc: string;
  date_unix: number;
  upcoming: boolean;
  success?: boolean | null;
  details?: string | null;
  links: SpaceXLaunchLinks;
}
