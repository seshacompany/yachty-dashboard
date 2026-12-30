import { useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { REFUNDS_TABLE_HEADERS } from "../../data/refunds.constants";
import type { Refund, RefundsMeta } from "../../types/refunds.types";
import { RefundDetailsDialog } from "./RefundDetailsDialog";
import { RefundsTableRow } from "./RefundsTableRow";

type Props = { refunds: Refund[]; meta?: RefundsMeta; isLoading: boolean; isError: boolean; error: unknown; isFetching: boolean; onRetry: () => void; onPageChange: (page: number) => void };

export function RefundsTable({ refunds, meta, isLoading, isError, error, isFetching, onRetry, onPageChange }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  if (isError && !refunds.length) {
    return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات المبالغ المستردة" isFetching={isFetching} onRetry={onRetry} />;
  }

  const totalPages = meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          <TableLayout<Refund> headers={REFUNDS_TABLE_HEADERS} data={refunds ?? []} isLoading={isLoading} skeletonRows={6} emptyMessage="لا توجد عمليات استرداد مطابقة لخيارات البحث الحالية">
            {(row, selected, setSelected) => (
              <RefundsTableRow key={row.id} item={row} selected={selected} setSelected={setSelected} onRowClick={(r) => { setSelectedId(r.id); setDetailsOpen(true); }} />
            )}
          </TableLayout>
        </div>
        {totalPages > 1 ? <PaginationLayout totalPages={totalPages} currentPage={meta?.page ?? 1} onPageChange={onPageChange} /> : null}
      </div>
      <RefundDetailsDialog refundId={selectedId} open={detailsOpen} onOpenChange={(open) => { setDetailsOpen(open); if (!open) setSelectedId(null); }} />
    </>
  );
}
