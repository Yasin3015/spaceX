import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { LaunchHero } from "@/components/launch/LaunchHero";
import { LaunchLinks } from "@/components/launch/LaunchLinks";
import { LaunchMetaGrid } from "@/components/launch/LaunchMetaGrid";
import { LaunchWebcast } from "@/components/launch/LaunchWebcast";
import { fetchLaunchById } from "@/services/spacex-api";
import type { SpaceXLaunch } from "@/types/launch";
import { AppIcon } from "@/components/ui/AppIcon";
import { getLaunchDisplayStatus } from "@/utils/launch-status";

interface LaunchPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: LaunchPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const launch = await fetchLaunchById(id);
    if (!launch) return { title: "Mission not found" };
    return {
      title: launch.name,
      description: launch.details?.slice(0, 160) || `Flight ${launch.flight_number}`,
    };
  } catch {
    return { title: "Mission" };
  }
}

export default async function LaunchPage({ params }: LaunchPageProps) {
  const { id } = await params;

  let launch: SpaceXLaunch | null = null;
  try {
    launch = await fetchLaunchById(id);
  } catch {
    throw new Error("Failed to load mission details from SpaceX.");
  }

  if (!launch) {
    notFound();
  }

  const status = getLaunchDisplayStatus(launch);
  const youtubeId = launch.links.youtube_id;
  const webcast = launch.links.webcast;

  return (
    <div className="mx-auto max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
      >
        <AppIcon icon={FiArrowLeft} className="h-4 w-4" />
        Back to directory
      </Link>

      <article className="glass-panel mt-8 rounded-2xl p-6 sm:p-8 lg:p-10">
        <LaunchHero launch={launch} status={status} />
        <LaunchMetaGrid launch={launch} />

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-white">
            Details
          </h2>
          <p className="mt-3 whitespace-pre-wrap leading-relaxed text-slate-300">
            {launch.details?.trim()
              ? launch.details
              : "No detailed description is available for this mission."}
          </p>
        </section>

        <LaunchLinks links={launch.links} />
        <LaunchWebcast
          missionName={launch.name}
          youtubeId={youtubeId}
          webcast={webcast}
        />
      </article>
    </div>
  );
}
