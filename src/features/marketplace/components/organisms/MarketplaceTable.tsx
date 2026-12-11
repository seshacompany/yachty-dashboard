import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { MARKETPLACE_TABLE_HEADERS } from "../../data/marketplace.constants";
import { useMarketplaceFilters } from "../../hooks/useMarketplaceFilters";
import { useMarketplaceProducts } from "../../hooks/useMarketplaceProducts";
import type { MarketplaceProduct } from "../../types/marketplace.types";
import { MarketplaceTableSkeleton } from "../molecules/MarketplaceTableSkeleton";
import { MarketplaceDecisionDialog } from "./MarketplaceDecisionDialog";
import { MarketplaceDetailsDialog } from "./MarketplaceDetailsDialog";
import { MarketplaceTableRow } from "./MarketplaceTableRow";

type MarketplaceTableProps = {
  onTotalChange?: (total: number) => void;
};

export function MarketplaceTable({ onTotalChange }: MarketplaceTableProps) {
  const { queryParams, setPage } = useMarketplaceFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useMarketplaceProducts(queryParams);

  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForDecision, setSelectedForDecision] =
    useState<MarketplaceProduct | null>(null);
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
          {getApiErrorMessage(error, "تعذر تحميل بيانات منتجات المتجر")}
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
            <MarketplaceTableSkeleton rows={8} />
          ) : (
            <TableLayout<MarketplaceProduct>
              headers={MARKETPLACE_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد منتجات تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <MarketplaceTableRow
                  key={row.id}
                  product={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(product) => {
                    setSelectedProductId(product.id);
                    setDetailsOpen(true);
                  }}
                  onOpenDecision={(product) => {
                    setSelectedForDecision(product);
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

      <MarketplaceDetailsDialog
        productId={selectedProductId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenDecision={(product) => {
          setSelectedForDecision(product);
          setDecisionOpen(true);
        }}
      />

      <MarketplaceDecisionDialog
        product={selectedForDecision}
        open={decisionOpen}
        onOpenChange={setDecisionOpen}
      />
    </>
  );
}
