import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { CHARTERS_TABLE_HEADERS } from "../../data/charters.constants";
import { useCharters } from "../../hooks/useCharters";
import { useChartersFilters } from "../../hooks/useChartersFilters";
import type { Charter } from "../../types/charters.types";
import { ChartersTableSkeleton } from "../molecules/ChartersTableSkeleton";
import { CharterDecisionDialog } from "./CharterDecisionDialog";
import { CharterDetailsDialog } from "./CharterDetailsDialog";
import { ChartersTableRow } from "./ChartersTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function ChartersTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = useChartersFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useCharters(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [decisionItem, setDecisionItem] = useState<Charter | null>(null);
  const [decisionOpen, setDecisionOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات الرحلات البحرية" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <ChartersTableSkeleton rows={8} /> : (
            <TableLayout<Charter> headers={CHARTERS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد رحلات بحرية تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <ChartersTableRow key={row.id} charter={row} selected={selected} setSelected={setSelected} onRowClick={(c) => { setSelectedId(c.id); setDetailsOpen(true); }} onOpenDecision={(c) => { setDecisionItem(c); setDecisionOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <CharterDetailsDialog charterId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} onOpenDecision={(c) => { setDecisionItem(c); setDecisionOpen(true); }} />
      <CharterDecisionDialog charter={decisionItem} open={decisionOpen} onOpenChange={setDecisionOpen} />
    </>
  );
}
