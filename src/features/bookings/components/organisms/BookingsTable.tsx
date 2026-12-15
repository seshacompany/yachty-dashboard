import { useEffect, useState } from "react";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { BOOKINGS_TABLE_HEADERS } from "../../data/bookings.constants";
import { useBookings } from "../../hooks/useBookings";
import { useBookingsFilters } from "../../hooks/useBookingsFilters";
import type { Booking } from "../../types/bookings.types";
import { BookingsTableSkeleton } from "../molecules/BookingsTableSkeleton";
import { BookingDetailsDialog } from "./BookingDetailsDialog";
import { BookingsTableRow } from "./BookingsTableRow";

export function BookingsTable({ onTotalChange }: { onTotalChange?: (total: number) => void }) {
  const { queryParams, setPage } = useBookingsFilters();
  const { data, isLoading, isError, error, refetch, isFetching } = useBookings(queryParams);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (onTotalChange && data?.meta?.total !== undefined) onTotalChange(data.meta.total);
  }, [onTotalChange, data?.meta?.total]);

  if (isError) return <TableErrorState error={error} fallbackMessage="تعذر تحميل بيانات الحجوزات" isFetching={isFetching} onRetry={() => refetch()} />;
  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
          {isLoading ? <BookingsTableSkeleton rows={8} /> : (
            <TableLayout<Booking> headers={BOOKINGS_TABLE_HEADERS} data={data?.data ?? []} isLoading={false} emptyMessage="لا توجد حجوزات تطابق خيارات البحث الحالية">
              {(row, selected, setSelected) => (
                <BookingsTableRow key={row.id} booking={row} selected={selected} setSelected={setSelected} onRowClick={(b) => { setSelectedId(b.id); setDetailsOpen(true); }} />
              )}
            </TableLayout>
          )}
        </div>
        {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={queryParams.page ?? 1} onPageChange={setPage} />}
      </div>
      <BookingDetailsDialog bookingId={selectedId} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </>
  );
}
