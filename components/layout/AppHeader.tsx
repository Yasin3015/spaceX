"use client";

import Link from "next/link";
import { FiNavigation } from "react-icons/fi";
import { AppIcon } from "@/components/ui/AppIcon";

export function AppHeader() {
  return (
    <header className="glass-panel sticky top-0 z-40 transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-slate-100 transition-colors hover:text-cyan-300"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-cyan-500 to-indigo-600 text-lg shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-cyan-500/30"
            aria-hidden
          >
            <AppIcon icon={FiNavigation} className="h-4.5 w-4.5 text-white" />
          </span>
          <span className="hidden sm:inline">Aerospace Mission Directory</span>
          <span className="sm:hidden">AMD</span>
        </Link>

        <div className="text-xs font-semibold uppercase tracking-wide text-cyan-400/90">
          SPACRX LAUNCHES
        </div>
      </div>
    </header>
  );
}
