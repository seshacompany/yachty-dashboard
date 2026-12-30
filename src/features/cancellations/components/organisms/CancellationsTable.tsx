import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { CANCELLATIONS_TABLE_HEADERS } from "../../data/cancellations.constants";
import { useCancellations } from "../../hooks/useCancellations";
import { useCancellationsFilters } from "../../hooks/useCancellationsFilters";
import type { CancellationRequest } from "../../types/cancellations.types";
import { CancellationsTableSkeleton } from "../molecules/CancellationsTableSkeleton";
import { CancellationDetailsDialog } from "./CancellationDetailsDialog";
import { CancellationsTableRow } from "./CancellationsTableRow";

export function CancellationsTable({ onTotalChange }: { onTotalChange?: (total: number) => void }) {
  const { queryParams, setPage } = useCancellationsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useCancellations(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل طلبات الإلغاء" isFetching={isFetching} onRetry={() => refetch()} />;
  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <CancellationsTableSkeleton rows={8} /> : (
            <TableLayout<CancellationRequest> headers={CANCELLATIONS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد طلبات إلغاء تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <CancellationsTableRow key={row.id} item={row} selected={selected} setSelected={setSelected} onRowClick={(c) => { setSelectedId(c.id); setDetailsOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <CancellationDetailsDialog cancellationId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </>
  );
}
