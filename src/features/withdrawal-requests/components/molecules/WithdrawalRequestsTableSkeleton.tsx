import { HeaderTable } from "@/layouts/table/HeaderTable";
import { Skeleton } from "@/shared/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/table";
import { WITHDRAWAL_REQUESTS_TABLE_HEADERS } from "../../data/withdrawalRequests.constants";

type WithdrawalRequestsTableSkeletonProps = {
  rows?: number;
};

export function WithdrawalRequestsTableSkeleton({
  rows = 8,
}: WithdrawalRequestsTableSkeletonProps) {
  return (
    <div className="w-full rounded-xl">
      <Table>
        <HeaderTable
          allSelected={false}
          headers={WITHDRAWAL_REQUESTS_TABLE_HEADERS}
          toggleAll={() => {}}
        />
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <TableRow
              key={`withdrawal-skeleton-${rowIdx}`}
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
                  <Skeleton className="h-3.5 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </TableCell>
              <TableCell className="p-3 py-5 text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <Skeleton className="h-3.5 w-36" />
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
                <Skeleton className="h-7 w-20 rounded-lg mx-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
