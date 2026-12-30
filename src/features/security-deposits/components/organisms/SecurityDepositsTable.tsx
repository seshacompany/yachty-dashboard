import { useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { SECURITY_DEPOSITS_TABLE_HEADERS } from "../../data/securityDeposits.constants";
import type { SecurityDeposit, SecurityDepositsMeta } from "../../types/securityDeposits.types";
import { SecurityDepositDetailsDialog } from "./SecurityDepositDetailsDialog";
import { SecurityDepositsTableRow } from "./SecurityDepositsTableRow";

type Props = { deposits: SecurityDeposit[]; meta?: SecurityDepositsMeta; isLoading: boolean; isError: boolean; error: unknown; isFetching: boolean; onRetry: () => void; onPageChange: (page: number) => void };

export function SecurityDepositsTable({ deposits, meta, isLoading, isError, error, isFetching, onRetry, onPageChange }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  if (isError && !deposits.length) {
    return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات مبالغ التأمين" isFetching={isFetching} onRetry={onRetry} />;
  }

  const totalPages = meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          <TableLayout<SecurityDeposit> headers={SECURITY_DEPOSITS_TABLE_HEADERS} data={deposits ?? []} isLoading={isLoading} skeletonRows={6} emptyMessage="لا توجد مبالغ تأمين مطابقة لخيارات البحث الحالية">
            {(row, selected, setSelected) => (
              <SecurityDepositsTableRow key={row.id} item={row} selected={selected} setSelected={setSelected} onRowClick={(d) => { setSelectedId(d.id); setDetailsOpen(true); }} />
            )}
          </TableLayout>
        </div>
        {totalPages > 1 ? <PaginationLayout totalPages={totalPages} currentPage={meta?.page ?? 1} onPageChange={onPageChange} /> : null}
      </div>
      <SecurityDepositDetailsDialog depositId={selectedId} open={detailsOpen} onOpenChange={(open) => { setDetailsOpen(open); if (!open) setSelectedId(null); }} />
    </>
  );
}
