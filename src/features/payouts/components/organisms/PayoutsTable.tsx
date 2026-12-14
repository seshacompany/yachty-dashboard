import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { PAYOUTS_TABLE_HEADERS } from "../../data/payouts.constants";
import { usePayouts } from "../../hooks/usePayouts";
import { usePayoutsFilters } from "../../hooks/usePayoutsFilters";
import type { Payout } from "../../types/payouts.types";
import { PayoutsTableSkeleton } from "../molecules/PayoutsTableSkeleton";
import { PayoutDetailsDialog } from "./PayoutDetailsDialog";
import { PayoutReconcileDialog } from "./PayoutReconcileDialog";
import { PayoutsTableRow } from "./PayoutsTableRow";

type PayoutsTableProps = {
  onTotalChange?: (total: number) => void;
};

export function PayoutsTable({ onTotalChange }: PayoutsTableProps) {
  const { queryParams, setPage } = usePayoutsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePayouts(queryParams);

  const [selectedPayoutId, setSelectedPayoutId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForReconcile, setSelectedForReconcile] =
    useState<Payout | null>(null);
  const [reconcileOpen, setReconcileOpen] = useState(false);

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
          {getApiErrorMessage(error, "تعذر تحميل التحويلات المالية")}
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
            <PayoutsTableSkeleton rows={8} />
          ) : (
            <TableLayout<Payout>
              headers={PAYOUTS_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد تحويلات مالية تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <PayoutsTableRow
                  key={row.id}
                  payout={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(payout) => {
                    setSelectedPayoutId(payout.id);
                    setDetailsOpen(true);
                  }}
                  onOpenReconcile={(payout) => {
                    setSelectedForReconcile(payout);
                    setReconcileOpen(true);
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

      <PayoutDetailsDialog
        payoutId={selectedPayoutId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenReconcile={(payout) => {
          setSelectedForReconcile(payout);
          setReconcileOpen(true);
        }}
      />

      <PayoutReconcileDialog
        payout={selectedForReconcile}
        open={reconcileOpen}
        onOpenChange={setReconcileOpen}
      />
    </>
  );
}
