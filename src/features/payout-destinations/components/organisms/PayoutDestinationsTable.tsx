import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { PAYOUT_DESTINATIONS_TABLE_HEADERS } from "../../data/payoutDestinations.constants";
import { usePayoutDestinations } from "../../hooks/usePayoutDestinations";
import { usePayoutDestinationsFilters } from "../../hooks/usePayoutDestinationsFilters";
import type { PayoutDestination } from "../../types/payoutDestinations.types";
import { PayoutDestinationsTableSkeleton } from "../molecules/PayoutDestinationsTableSkeleton";
import { PayoutDestinationDecisionDialog } from "./PayoutDestinationDecisionDialog";
import { PayoutDestinationDetailsDialog } from "./PayoutDestinationDetailsDialog";
import { PayoutDestinationsTableRow } from "./PayoutDestinationsTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function PayoutDestinationsTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = usePayoutDestinationsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = usePayoutDestinations(queryParams);
  const [detailsItem, setDetailsItem] = useState<PayoutDestination | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [decisionItem, setDecisionItem] = useState<PayoutDestination | null>(null);
  const [decisionOpen, setDecisionOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل وسائل السحب" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <PayoutDestinationsTableSkeleton rows={8} /> : (
            <TableLayout<PayoutDestination> headers={PAYOUT_DESTINATIONS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد وسائل سحب تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <PayoutDestinationsTableRow key={row.id} destination={row} selected={selected} setSelected={setSelected} onRowClick={(d) => { setDetailsItem(d); setDetailsOpen(true); }} onOpenDecision={(d) => { setDecisionItem(d); setDecisionOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <PayoutDestinationDetailsDialog destination={detailsItem} open={detailsOpen} onOpenChange={setDetailsOpen} onOpenDecision={(d) => { setDecisionItem(d); setDecisionOpen(true); }} />
      <PayoutDestinationDecisionDialog destination={decisionItem} open={decisionOpen} onOpenChange={setDecisionOpen} />
    </>
  );
}
