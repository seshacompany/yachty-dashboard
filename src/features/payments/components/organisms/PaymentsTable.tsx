import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { PAYMENTS_TABLE_HEADERS } from "../../data/payments.constants";
import { usePayments } from "../../hooks/usePayments";
import { usePaymentsFilters } from "../../hooks/usePaymentsFilters";
import type { Payment } from "../../types/payments.types";
import { PaymentsTableSkeleton } from "../molecules/PaymentsTableSkeleton";
import { PaymentDetailsDialog } from "./PaymentDetailsDialog";
import { PaymentsTableRow } from "./PaymentsTableRow";

type PaymentsTableProps = {
  onTotalChange?: (total: number) => void;
};

export function PaymentsTable({ onTotalChange }: PaymentsTableProps) {
  const { queryParams, setPage } = usePaymentsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePayments(queryParams);

  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
    null,
  );
  const [detailsOpen, setDetailsOpen] = useState(false);

  const totalCount = data?.meta?.total;

  useEffect(() => {
    if (onTotalChange && totalCount !== undefined) {
      onTotalChange(totalCount);
    }
  }, [onTotalChange, totalCount]);

  if (isError) {
    return (
      <div
        dir="rtl"
        className="w-full rounded-2xl border border-destructive/30 bg-destructive/10 p-8 flex flex-col items-center justify-center gap-4 text-center"
      >
        <p className="text-destructive font-bold text-base">
          {getApiErrorMessage(error, "تعذر تحميل سجل عمليات الدفع")}
        </p>
        <Button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="bg-primary text-white rounded-lg px-6 py-2 cursor-pointer"
        >
          {isFetching ? "جاري إعادة المحاولة..." : "إعادة المحاولة"}
        </Button>
      </div>
    );
  }

  const items = data?.data ?? [];
  const totalPages = data?.meta?.totalPages ?? 1;
  const currentPage = queryParams.page ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? (
            <PaymentsTableSkeleton rows={8} />
          ) : (
            <TableLayout<Payment>
              headers={PAYMENTS_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد عمليات دفع تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <PaymentsTableRow
                  key={row.id}
                  payment={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(payment) => {
                    setSelectedPaymentId(payment.id);
                    setDetailsOpen(true);
                  }}
                />
              )}
            </TableLayout>
          )}
        </div>

        {totalPages > 1 && (
          <PaginationLayout
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setPage}
          />
        )}
      </div>

      <PaymentDetailsDialog
        paymentId={selectedPaymentId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </>
  );
}
