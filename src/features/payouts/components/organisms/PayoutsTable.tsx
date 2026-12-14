import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { PAYOUTS_TABLE_HEADERS } from "../../data/payouts.constants";
import { usePayouts } from "../../hooks/usePayouts";
import { usePayoutsFilters } from "../../hooks/usePayoutsFilters";
import type { Payout } from "../../types/payouts.types";
import { PayoutsTableSkeleton } from "../molecules/PayoutsTableSkeleton";
import { PayoutDetailsDialog } from "./PayoutDetailsDialog";
import { PayoutReconcileDialog } from "./PayoutReconcileDialog";
import { PayoutsTableRow } from "./PayoutsTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function PayoutsTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = usePayoutsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = usePayouts(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [reconcileItem, setReconcileItem] = useState<Payout | null>(null);
  const [reconcileOpen, setReconcileOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل التحويلات المالية" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <PayoutsTableSkeleton rows={8} /> : (
            <TableLayout<Payout> headers={PAYOUTS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد تحويلات مالية تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <PayoutsTableRow key={row.id} payout={row} selected={selected} setSelected={setSelected} onRowClick={(p) => { setSelectedId(p.id); setDetailsOpen(true); }} onOpenReconcile={(p) => { setReconcileItem(p); setReconcileOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <PayoutDetailsDialog payoutId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} onOpenReconcile={(p) => { setReconcileItem(p); setReconcileOpen(true); }} />
      <PayoutReconcileDialog payout={reconcileItem} open={reconcileOpen} onOpenChange={setReconcileOpen} />
    </>
  );
}
