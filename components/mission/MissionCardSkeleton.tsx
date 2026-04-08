import { Skeleton } from "@/components/ui/Skeleton";

export function MissionCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-700/80 bg-slate-900/50 p-5 shadow-sm">
      <div className="mb-3 flex justify-between gap-2">
        <Skeleton className="h-6 flex-1 rounded-md" />
        <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
      </div>
      <Skeleton className="h-3.5 w-24" />
      <div className="mt-5 border-t border-slate-700/80 pt-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-2 h-4 w-2/3" />
      </div>
    </div>
  );
}
