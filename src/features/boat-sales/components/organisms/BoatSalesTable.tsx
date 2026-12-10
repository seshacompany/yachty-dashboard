import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { headers } from "../../data/tableData";
import { useBoatSales } from "../../hooks/useBoatSales";
import { useBoatSalesFilters } from "../../hooks/useBoatSalesFilters";
import type { BoatSaleItem } from "../../types";
import { BoatSaleDecisionDialog } from "./BoatSaleDecisionDialog";
import { BoatSaleTableRow } from "./BoatSaleTableRow";
import { BoatSaleDetailsDialog } from "./details/BoatSaleDetailsDialog";

type BoatSalesTableProps = {
  onTotalChange?: (total: number) => void;
};

export function BoatSalesTable({ onTotalChange }: BoatSalesTableProps) {
  const { queryParams, setPage } = useBoatSalesFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useBoatSales(queryParams);

  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForDecision, setSelectedForDecision] =
    useState<BoatSaleItem | null>(null);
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
          {getApiErrorMessage(error, "تعذر تحميل بيانات يخوت البيع")}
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
          <TableLayout<BoatSaleItem>
            headers={headers}
            data={items}
            isLoading={isLoading}
            skeletonRows={8}
            emptyMessage="لا توجد يخوت معروضة للبيع تطابق خيارات البحث الحالية"
          >
            {(row, selected, setSelected) => (
              <BoatSaleTableRow
                key={row.id}
                sale={row}
                selected={selected}
                setSelected={setSelected}
                onRowClick={(sale) => {
                  setSelectedSaleId(sale.id);
                  setDetailsOpen(true);
                }}
                onOpenDecision={(sale) => {
                  setSelectedForDecision(sale);
                  setDecisionOpen(true);
                }}
              />
            )}
          </TableLayout>
        </div>

        {totalPages > 1 && (
          <PaginationLayout
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setPage}
          />
        )}
      </div>

      <BoatSaleDetailsDialog
        saleId={selectedSaleId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenDecision={(sale) => {
          setSelectedForDecision(sale);
          setDecisionOpen(true);
        }}
      />

      <BoatSaleDecisionDialog
        sale={selectedForDecision}
        open={decisionOpen}
        onOpenChange={setDecisionOpen}
      />
    </>
  );
}
