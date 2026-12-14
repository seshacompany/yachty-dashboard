import { HeaderTable } from "@/layouts/table/HeaderTable";
import { Skeleton } from "@/shared/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/table";
import { PAYOUTS_TABLE_HEADERS } from "../../data/payouts.constants";

type PayoutsTableSkeletonProps = {
  rows?: number;
};

export function PayoutsTableSkeleton({ rows = 8 }: PayoutsTableSkeletonProps) {
  return (
    <div className="w-full rounded-xl">
      <Table>
        <HeaderTable
          allSelected={false}
          headers={PAYOUTS_TABLE_HEADERS}
          toggleAll={() => {}}
        />
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <TableRow
              key={`payouts-skeleton-${rowIdx}`}
              className="border-t border-sidebar/20 dark:border-white/10"
            >
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-4 w-4 mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-4 w-20 mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-36" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-5 w-20 rounded-full mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-3.5 w-20 mx-auto" />
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <Skeleton className="h-7 w-28 rounded-lg mx-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
