import { Hash, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import { CANCELLATION_STATUS_OPTIONS } from "../../data/cancellations.constants";
import { useCancellationsFilters } from "../../hooks/useCancellationsFilters";

export function CancellationsFilterBar({ totalCount }: { totalCount?: number }) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useCancellationsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="طلبات الإلغاء (Cancellations)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="الحالة"
          allLabel="الكل (الحالة)"
          options={CANCELLATION_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <DebouncedFilterInput paramKey="booking_id" placeholder="معرّف الحجز (Booking ID)..." icon={Hash} />
        <DebouncedFilterInput paramKey="requested_by" placeholder="معرّف مقدم الطلب (Requester ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
