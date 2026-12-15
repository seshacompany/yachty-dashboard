import { Skeleton } from "@/shared/ui/skeleton";

export function PlatformFeesSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-36 w-full rounded-2xl" />
      <Skeleton className="h-52 w-full rounded-2xl" />
      <Skeleton className="h-52 w-full rounded-2xl" />
    </div>
  );
}
