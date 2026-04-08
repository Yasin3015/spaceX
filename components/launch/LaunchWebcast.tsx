import { FiExternalLink } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";

export function LaunchWebcast({
  missionName,
  youtubeId,
  webcast,
}: {
  missionName: string;
  youtubeId?: string | null;
  webcast?: string | null;
}) {
  if (!youtubeId && !webcast) return null;

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-white">Webcast</h2>
      {youtubeId ? (
        <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-slate-700 bg-black/90 shadow-2xl shadow-slate-950/50">
          <iframe
            title={`${missionName} webcast`}
            src={`https://www.youtube.com/embed/${youtubeId}`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : webcast ? (
        <a
          href={webcast}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
        >
          Open webcast
          <AppIcon icon={FiExternalLink} className="h-4 w-4" />
        </a>
      ) : null}
    </section>
  );
}
