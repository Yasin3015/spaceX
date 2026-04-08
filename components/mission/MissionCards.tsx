import type { SpaceXLaunch } from "@/types/launch";
import { MissionCard } from "@/components/mission/MissionCard";

export function MissionCards({ launches }: { launches: SpaceXLaunch[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {launches.map((launch) => (
        <li key={launch.id}>
          <MissionCard launch={launch} />
        </li>
      ))}
    </ul>
  );
}
