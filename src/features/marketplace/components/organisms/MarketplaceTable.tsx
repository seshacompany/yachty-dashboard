import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { MARKETPLACE_TABLE_HEADERS } from "../../data/marketplace.constants";
import { useMarketplaceFilters } from "../../hooks/useMarketplaceFilters";
import { useMarketplaceProducts } from "../../hooks/useMarketplaceProducts";
import type { MarketplaceProduct } from "../../types/marketplace.types";
import { MarketplaceTableSkeleton } from "../molecules/MarketplaceTableSkeleton";
import { MarketplaceDecisionDialog } from "./MarketplaceDecisionDialog";
import { MarketplaceDetailsDialog } from "./MarketplaceDetailsDialog";
import { MarketplaceTableRow } from "./MarketplaceTableRow";

type Props = { onTotalChange?: (total: number) => void };

export function MarketplaceTable({ onTotalChange }: Props) {
  const { queryParams, setPage } = useMarketplaceFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useMarketplaceProducts(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [decisionItem, setDecisionItem] = useState<MarketplaceProduct | null>(null);
  const [decisionOpen, setDecisionOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات منتجات المتجر" isFetching={isFetching} onRetry={() => refetch()} />;

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <MarketplaceTableSkeleton rows={8} /> : (
            <TableLayout<MarketplaceProduct> headers={MARKETPLACE_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد منتجات تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <MarketplaceTableRow key={row.id} product={row} selected={selected} setSelected={setSelected} onRowClick={(p) => { setSelectedId(p.id); setDetailsOpen(true); }} onOpenDecision={(p) => { setDecisionItem(p); setDecisionOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <MarketplaceDetailsDialog productId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} onOpenDecision={(p) => { setDecisionItem(p); setDecisionOpen(true); }} />
      <MarketplaceDecisionDialog product={decisionItem} open={decisionOpen} onOpenChange={setDecisionOpen} />
    </>
  );
}
