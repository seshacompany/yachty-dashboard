import { Anchor, Compass, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  BOOKING_CURRENCY_OPTIONS,
  BOOKING_LISTING_TYPE_OPTIONS,
  BOOKING_STATUS_OPTIONS,
} from "../../data/bookings.constants";
import { useBookingsFilters } from "../../hooks/useBookingsFilters";

export function BookingsFilterBar({ totalCount }: { totalCount?: number }) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } = useBookingsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader title="الحجوزات (Bookings)" totalCount={totalCount} hasActiveFilters={hasActiveFilters} onReset={resetFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <FilterSelect value={searchParams.get("status") || "all"} placeholder="الحالة" allLabel="الكل (الحالة)" options={BOOKING_STATUS_OPTIONS} onValueChange={(v) => setFilterParam("status", v)} />
        <FilterSelect value={searchParams.get("listing_type") || "all"} placeholder="النوع" allLabel="الكل (النوع)" options={BOOKING_LISTING_TYPE_OPTIONS} onValueChange={(v) => setFilterParam("listing_type", v)} />
        <FilterSelect value={searchParams.get("currency") || "all"} placeholder="العملة" allLabel="الكل (العملة)" options={BOOKING_CURRENCY_OPTIONS} onValueChange={(v) => setFilterParam("currency", v)} />
        <DebouncedFilterInput paramKey="renter_user_id" placeholder="معرّف المستأجر (Renter ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="boat_rental_id" placeholder="معرّف يخت الإيجار (Rental ID)..." icon={Anchor} />
        <DebouncedFilterInput paramKey="yacht_charter_id" placeholder="معرّف الرحلة (Charter ID)..." icon={Compass} />
      </div>
    </div>
  );
}
