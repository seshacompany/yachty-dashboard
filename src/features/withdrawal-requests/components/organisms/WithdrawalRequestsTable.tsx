import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { WITHDRAWAL_REQUESTS_TABLE_HEADERS } from "../../data/withdrawalRequests.constants";
import { useWithdrawalRequests } from "../../hooks/useWithdrawalRequests";
import { useWithdrawalRequestsFilters } from "../../hooks/useWithdrawalRequestsFilters";
import type { WithdrawalRequest } from "../../types/withdrawalRequests.types";
import { WithdrawalRequestsTableSkeleton } from "../molecules/WithdrawalRequestsTableSkeleton";
import { WithdrawalDecisionDialog } from "./WithdrawalDecisionDialog";
import { WithdrawalDetailsDialog } from "./WithdrawalDetailsDialog";
import { WithdrawalRequestsTableRow } from "./WithdrawalRequestsTableRow";

type WithdrawalRequestsTableProps = {
  onTotalChange?: (total: number) => void;
};

export function WithdrawalRequestsTable({
  onTotalChange,
}: WithdrawalRequestsTableProps) {
  const { queryParams, setPage } = useWithdrawalRequestsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useWithdrawalRequests(queryParams);

  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null,
  );
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForDecision, setSelectedForDecision] =
    useState<WithdrawalRequest | null>(null);
  const [decisionOpen, setDecisionOpen] = useState(false);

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
          {getApiErrorMessage(error, "تعذر تحميل طلبات السحب")}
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
            <WithdrawalRequestsTableSkeleton rows={8} />
          ) : (
            <TableLayout<WithdrawalRequest>
              headers={WITHDRAWAL_REQUESTS_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد طلبات سحب تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <WithdrawalRequestsTableRow
                  key={row.id}
                  request={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(req) => {
                    setSelectedRequestId(req.id);
                    setDetailsOpen(true);
                  }}
                  onOpenDecision={(req) => {
                    setSelectedForDecision(req);
                    setDecisionOpen(true);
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

      <WithdrawalDetailsDialog
        requestId={selectedRequestId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenDecision={(req) => {
          setSelectedForDecision(req);
          setDecisionOpen(true);
        }}
      />

      <WithdrawalDecisionDialog
        request={selectedForDecision}
        open={decisionOpen}
        onOpenChange={setDecisionOpen}
      />
    </>
  );
}
