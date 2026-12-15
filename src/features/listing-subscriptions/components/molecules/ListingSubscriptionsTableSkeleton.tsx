import { HeaderTable } from "@/layouts/table/HeaderTable";
import { Skeleton } from "@/shared/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/table";
import { SUBSCRIPTIONS_TABLE_HEADERS } from "../../data/listingSubscriptions.constants";

export function ListingSubscriptionsTableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="w-full rounded-xl">
      <Table>
        <HeaderTable allSelected={false} headers={SUBSCRIPTIONS_TABLE_HEADERS} toggleAll={() => {}} />
        <TableBody>
          {Array.from({ length: rows }).map((_, i) => (
            <TableRow key={`sub-skel-${i}`} className="border-t border-sidebar/20 dark:border-white/10">
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-4 w-4 mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-5 w-20 rounded-full mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-3.5 w-32 mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-3.5 w-28 mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-3.5 w-24 mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-3.5 w-28 mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-5 w-20 rounded-full mx-auto" /></TableCell>
              <TableCell className="p-3 py-5 text-center"><Skeleton className="h-3.5 w-20 mx-auto" /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
