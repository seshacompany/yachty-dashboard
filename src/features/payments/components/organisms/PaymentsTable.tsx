import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { PAYMENTS_TABLE_HEADERS } from "../../data/payments.constants";
import { usePayments } from "../../hooks/usePayments";
import { usePaymentsFilters } from "../../hooks/usePaymentsFilters";
import type { Payment } from "../../types/payments.types";
import { PaymentsTableSkeleton } from "../molecules/PaymentsTableSkeleton";
import { PaymentDetailsDialog } from "./PaymentDetailsDialog";
import { PaymentsTableRow } from "./PaymentsTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function PaymentsTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = usePaymentsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = usePayments(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل سجل عمليات الدفع" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <PaymentsTableSkeleton rows={8} /> : (
            <TableLayout<Payment> headers={PAYMENTS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد عمليات دفع تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <PaymentsTableRow key={row.id} payment={row} selected={selected} setSelected={setSelected} onRowClick={(p) => { setSelectedId(p.id); setDetailsOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <PaymentDetailsDialog paymentId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </>
  );
}
