import { HeaderTable } from "@/layouts/table/HeaderTable";
import { Skeleton } from "@/shared/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/table";
import { CHARTERS_TABLE_HEADERS } from "../../data/charters.constants";

type ChartersTableSkeletonProps = {
  rows?: number;
};

export function ChartersTableSkeleton({
  rows = 8,
}: ChartersTableSkeletonProps) {
  return (
    <div className="w-full rounded-xl">
      <Table>
        <HeaderTable
          allSelected={false}
          headers={CHARTERS_TABLE_HEADERS}
          toggleAll={() => {}}
        />
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <TableRow
              key={`charters-skeleton-${rowIdx}`}
              className="border-t border-sidebar/20 dark:border-white/10"
            >
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-4 w-4 mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5">
                <div className="flex items-center justify-center gap-3">
                  <Skeleton className="size-10 rounded-lg shrink-0" />
                  <div className="flex flex-col gap-1.5 w-28">
                    <Skeleton className="h-3.5 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-5 w-20 rounded-full mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-7 w-20 rounded-lg mx-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
