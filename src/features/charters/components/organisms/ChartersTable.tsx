import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { CHARTERS_TABLE_HEADERS } from "../../data/charters.constants";
import { useCharters } from "../../hooks/useCharters";
import { useChartersFilters } from "../../hooks/useChartersFilters";
import type { Charter } from "../../types/charters.types";
import { ChartersTableSkeleton } from "../molecules/ChartersTableSkeleton";
import { CharterDecisionDialog } from "./CharterDecisionDialog";
import { CharterDetailsDialog } from "./CharterDetailsDialog";
import { ChartersTableRow } from "./ChartersTableRow";

type ChartersTableProps = {
  onTotalChange?: (total: number) => void;
};

export function ChartersTable({ onTotalChange }: ChartersTableProps) {
  const { queryParams, setPage } = useChartersFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useCharters(queryParams);

  const [selectedCharterId, setSelectedCharterId] = useState<string | null>(
    null,
  );
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForDecision, setSelectedForDecision] =
    useState<Charter | null>(null);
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
          {getApiErrorMessage(error, "تعذر تحميل بيانات الرحلات البحرية")}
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
            <ChartersTableSkeleton rows={8} />
          ) : (
            <TableLayout<Charter>
              headers={CHARTERS_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد رحلات بحرية تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <ChartersTableRow
                  key={row.id}
                  charter={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(charter) => {
                    setSelectedCharterId(charter.id);
                    setDetailsOpen(true);
                  }}
                  onOpenDecision={(charter) => {
                    setSelectedForDecision(charter);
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

      <CharterDetailsDialog
        charterId={selectedCharterId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenDecision={(charter) => {
          setSelectedForDecision(charter);
          setDecisionOpen(true);
        }}
      />

      <CharterDecisionDialog
        charter={selectedForDecision}
        open={decisionOpen}
        onOpenChange={setDecisionOpen}
      />
    </>
  );
}
