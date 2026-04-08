import { FiExternalLink, FiFileText, FiGlobe } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { SpaceXLaunchLinks } from "@/types/launch";
import { AppIcon } from "@/components/ui/AppIcon";

export function LaunchLinks({ links }: { links: SpaceXLaunchLinks }) {
  const linkItems = [
    links.webcast
      ? { href: links.webcast, label: "Webcast link", icon: FiExternalLink }
      : null,
    links.article ? { href: links.article, label: "Article", icon: FiFileText } : null,
    links.wikipedia ? { href: links.wikipedia, label: "Wikipedia", icon: FiGlobe } : null,
  ].filter(Boolean) as { href: string; label: string; icon: IconType }[];

  if (linkItems.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-white">Related links</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {linkItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/55 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-200"
          >
            <AppIcon icon={item.icon} className="h-4 w-4" />
            {item.label}
          </a>
        ))}
      </div>
    </section>
  );
}
