import { useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { DEPOSIT_DISPUTES_TABLE_HEADERS } from "../../data/depositDisputes.constants";
import type { DepositDispute, DepositDisputesMeta } from "../../types/depositDisputes.types";
import { DepositDisputeDecisionDialog } from "./DepositDisputeDecisionDialog";
import { DepositDisputeDetailsDialog } from "./DepositDisputeDetailsDialog";
import { DepositDisputesTableRow } from "./DepositDisputesTableRow";

type Props = { disputes: DepositDispute[]; meta?: DepositDisputesMeta; isLoading: boolean; isError: boolean; error: unknown; isFetching: boolean; onRetry: () => void; onPageChange: (page: number) => void };

export function DepositDisputesTable({ disputes, meta, isLoading, isError, error, isFetching, onRetry, onPageChange }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [decideTarget, setDecideTarget] = useState<DepositDispute | null>(null);

  if (isError && !disputes.length) {
    return <TableErrorState error={error} fallbackMessage="تعذر تحميل نزاعات مبالغ التأمين" isFetching={isFetching} onRetry={onRetry} />;
  }

  const totalPages = meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          <TableLayout<DepositDispute> headers={DEPOSIT_DISPUTES_TABLE_HEADERS} data={disputes ?? []} isLoading={isLoading} skeletonRows={6} emptyMessage="لا توجد نزاعات مطابقة لخيارات البحث الحالية">
            {(row, selected, setSelected) => (
              <DepositDisputesTableRow key={row.id} item={row} selected={selected} setSelected={setSelected} onView={(d) => { setSelectedId(d.id); setDetailsOpen(true); }} onDecide={(d) => setDecideTarget(d)} />
            )}
          </TableLayout>
        </div>
        {totalPages > 1 ? <PaginationLayout totalPages={totalPages} currentPage={meta?.page ?? 1} onPageChange={onPageChange} /> : null}
      </div>
      <DepositDisputeDetailsDialog disputeId={selectedId} open={detailsOpen} onOpenChange={(o) => { setDetailsOpen(o); if (!o) setSelectedId(null); }} />
      <DepositDisputeDecisionDialog dispute={decideTarget} open={Boolean(decideTarget)} onOpenChange={(o) => { if (!o) setDecideTarget(null); }} />
    </>
  );
}
