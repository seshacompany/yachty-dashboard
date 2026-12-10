import { Skeleton } from "@/shared/ui/skeleton";

export function BoatSaleDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5 pt-2">
      <div className="p-4 rounded-xl bg-muted/30 border border-sidebar/10 flex items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-9 w-28 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-muted/30 border border-sidebar/10 flex flex-col gap-3"
          >
            <Skeleton className="h-5 w-36" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
