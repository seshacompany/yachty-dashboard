import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { WITHDRAWAL_REQUESTS_TABLE_HEADERS } from "../../data/withdrawalRequests.constants";
import { useWithdrawalRequests } from "../../hooks/useWithdrawalRequests";
import { useWithdrawalRequestsFilters } from "../../hooks/useWithdrawalRequestsFilters";
import type { WithdrawalRequest } from "../../types/withdrawalRequests.types";
import { WithdrawalRequestsTableSkeleton } from "../molecules/WithdrawalRequestsTableSkeleton";
import { WithdrawalDecisionDialog } from "./WithdrawalDecisionDialog";
import { WithdrawalDetailsDialog } from "./WithdrawalDetailsDialog";
import { WithdrawalRequestsTableRow } from "./WithdrawalRequestsTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function WithdrawalRequestsTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = useWithdrawalRequestsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useWithdrawalRequests(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [decisionItem, setDecisionItem] = useState<WithdrawalRequest | null>(null);
  const [decisionOpen, setDecisionOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل طلبات السحب" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <WithdrawalRequestsTableSkeleton rows={8} /> : (
            <TableLayout<WithdrawalRequest> headers={WITHDRAWAL_REQUESTS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد طلبات سحب تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <WithdrawalRequestsTableRow key={row.id} request={row} selected={selected} setSelected={setSelected} onRowClick={(r) => { setSelectedId(r.id); setDetailsOpen(true); }} onOpenDecision={(r) => { setDecisionItem(r); setDecisionOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <WithdrawalDetailsDialog requestId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} onOpenDecision={(r) => { setDecisionItem(r); setDecisionOpen(true); }} />
      <WithdrawalDecisionDialog request={decisionItem} open={decisionOpen} onOpenChange={setDecisionOpen} />
    </>
  );
}
