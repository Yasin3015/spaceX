import { HomePageContent } from "@/components/home/HomePageContent";
import { StartupGate } from "@/components/ui/StartupGate";
import { fetchLaunches } from "@/services/spacex-api";

/**
 * Server Component: fetches once per request (with ISR revalidate from the service layer).
 * Client islands (chart, filters) receive serializable props — no duplicate fetch.
 */
export default async function HomePage() {
  const launches = await fetchLaunches();

  return (
    <StartupGate>
      <HomePageContent launches={launches} />
    </StartupGate>
  );
}
