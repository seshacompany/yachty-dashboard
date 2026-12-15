import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { SUBSCRIPTIONS_TABLE_HEADERS } from "../../data/listingSubscriptions.constants";
import { useListingSubscriptions } from "../../hooks/useListingSubscriptions";
import { useListingSubscriptionsFilters } from "../../hooks/useListingSubscriptionsFilters";
import type { ListingSubscription } from "../../types/listingSubscriptions.types";
import { ListingSubscriptionsTableSkeleton } from "../molecules/ListingSubscriptionsTableSkeleton";
import { ListingSubscriptionDetailsDialog } from "./ListingSubscriptionDetailsDialog";
import { ListingSubscriptionsTableRow } from "./ListingSubscriptionsTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function ListingSubscriptionsTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = useListingSubscriptionsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useListingSubscriptions(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل اشتراكات الإدراج" isFetching={isFetching} onRetry={() => refetch()} />;
  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <ListingSubscriptionsTableSkeleton rows={8} /> : (
            <TableLayout<ListingSubscription> headers={SUBSCRIPTIONS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد اشتراكات تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <ListingSubscriptionsTableRow key={row.id} sub={row} selected={selected} setSelected={setSelected} onRowClick={(s) => { setSelectedId(s.id); setDetailsOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <ListingSubscriptionDetailsDialog subscriptionId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </>
  );
}
