import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  BookingCurrency,
  BookingListingType,
  BookingsQueryParams,
  BookingStatus,
} from "../types/bookings.types";

const FILTER_KEYS = [
  "status",
  "listing_type",
  "currency",
  "renter_user_id",
  "owner_user_id",
  "boat_rental_id",
  "yacht_charter_id",
] as const;

export function useBookingsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: BookingsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as BookingStatus) || undefined,
      listing_type: (searchParams.get("listing_type") as BookingListingType) || undefined,
      currency: (searchParams.get("currency") as BookingCurrency) || undefined,
      renter_user_id: searchParams.get("renter_user_id") || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
      boat_rental_id: searchParams.get("boat_rental_id") || undefined,
      yacht_charter_id: searchParams.get("yacht_charter_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
