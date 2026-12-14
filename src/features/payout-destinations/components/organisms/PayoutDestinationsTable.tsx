import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { PAYOUT_DESTINATIONS_TABLE_HEADERS } from "../../data/payoutDestinations.constants";
import { usePayoutDestinations } from "../../hooks/usePayoutDestinations";
import { usePayoutDestinationsFilters } from "../../hooks/usePayoutDestinationsFilters";
import type { PayoutDestination } from "../../types/payoutDestinations.types";
import { PayoutDestinationsTableSkeleton } from "../molecules/PayoutDestinationsTableSkeleton";
import { PayoutDestinationDecisionDialog } from "./PayoutDestinationDecisionDialog";
import { PayoutDestinationDetailsDialog } from "./PayoutDestinationDetailsDialog";
import { PayoutDestinationsTableRow } from "./PayoutDestinationsTableRow";

type PayoutDestinationsTableProps = {
  onTotalChange?: (total: number) => void;
};

export function PayoutDestinationsTable({
  onTotalChange,
}: PayoutDestinationsTableProps) {
  const { queryParams, setPage } = usePayoutDestinationsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePayoutDestinations(queryParams);

  const [selectedForDetails, setSelectedForDetails] =
    useState<PayoutDestination | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selectedForDecision, setSelectedForDecision] =
    useState<PayoutDestination | null>(null);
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
          {getApiErrorMessage(error, "تعذر تحميل وسائل السحب")}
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
            <PayoutDestinationsTableSkeleton rows={8} />
          ) : (
            <TableLayout<PayoutDestination>
              headers={PAYOUT_DESTINATIONS_TABLE_HEADERS}
              data={items}
              isLoading={false}
              emptyMessage="لا توجد وسائل سحب تطابق خيارات البحث الحالية"
            >
              {(row, selected, setSelected) => (
                <PayoutDestinationsTableRow
                  key={row.id}
                  destination={row}
                  selected={selected}
                  setSelected={setSelected}
                  onRowClick={(dest) => {
                    setSelectedForDetails(dest);
                    setDetailsOpen(true);
                  }}
                  onOpenDecision={(dest) => {
                    setSelectedForDecision(dest);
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

      <PayoutDestinationDetailsDialog
        destination={selectedForDetails}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onOpenDecision={(dest) => {
          setSelectedForDecision(dest);
          setDecisionOpen(true);
        }}
      />

      <PayoutDestinationDecisionDialog
        destination={selectedForDecision}
        open={decisionOpen}
        onOpenChange={setDecisionOpen}
      />
    </>
  );
}
