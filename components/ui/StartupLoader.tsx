import { MdRocketLaunch } from "react-icons/md";
import { AppIcon } from "@/components/ui/AppIcon";

const STARS = [
  { top: "12%", left: "16%", delay: "0s" },
  { top: "22%", left: "72%", delay: "0.6s" },
  { top: "30%", left: "42%", delay: "1.1s" },
  { top: "16%", left: "58%", delay: "1.7s" },
  { top: "38%", left: "24%", delay: "0.3s" },
  { top: "10%", left: "84%", delay: "1.4s" },
  { top: "44%", left: "66%", delay: "0.9s" },
  { top: "28%", left: "9%", delay: "1.9s" },
];

export function StartupLoader() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-linear-to-b from-sky-900 via-sky-950 to-slate-950">
      {STARS.map((star, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.9)] animate-loader-star"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
          }}
          aria-hidden
        />
      ))}

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 animate-loader-rocket text-cyan-300">
        <AppIcon
          icon={MdRocketLaunch}
          className="h-16 w-16 -rotate-45 drop-shadow-[0_0_16px_rgba(34,211,238,0.8)]"
        />
      </div>

      <div className="relative z-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">
          Initializing Mission Control
        </p>
        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Preparing launch data...
        </h2>
      </div>
    </div>
  );
}
