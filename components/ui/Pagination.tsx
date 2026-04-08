"use client";

import { memo, useMemo, Fragment } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getPageNumbers } from "@/utils/pagination";
import { AppIcon } from "@/components/ui/AppIcon";

export const Pagination = memo(function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const pages = useMemo(() => getPageNumbers(page, totalPages), [page, totalPages]);
  if (totalPages <= 1) return null;

  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-600 bg-slate-900/75 px-3 py-2 text-sm font-semibold text-slate-200 transition-all duration-200 enabled:hover:border-cyan-400/70 enabled:hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <AppIcon icon={FiChevronLeft} className="h-4 w-4" />
      </button>

      {pages.map((n, i) => {
        const active = n === page;
        const prev = pages[i - 1];
        const showEllipsis = prev && n - prev > 1;

        return (
          <Fragment key={n}>
            {showEllipsis && (
              <span className="flex items-center justify-center px-1 text-slate-400">
                ...
              </span>
            )}
            <button
              type="button"
              onClick={() => onPageChange(n)}
              aria-current={active ? "page" : undefined}
              className={`h-9 min-w-9 rounded-lg px-2 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-cyan-600 text-white shadow"
                  : "border border-slate-600 bg-slate-900/75 text-slate-200 hover:border-cyan-400/70 hover:bg-slate-800"
              }`}
            >
              {n}
            </button>
          </Fragment>
        );
      })}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-600 bg-slate-900/75 px-3 py-2 text-sm font-semibold text-slate-200 transition-all duration-200 enabled:hover:border-cyan-400/70 enabled:hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <AppIcon icon={FiChevronRight} className="h-4 w-4" />
      </button>
    </nav>
  );
});
