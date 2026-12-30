import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  CancellationsQueryParams,
  CancellationStatus,
} from "../types/cancellations.types";

const FILTER_KEYS = ["status", "booking_id", "requested_by", "owner_user_id"] as const;

export function useCancellationsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: CancellationsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as CancellationStatus) || undefined,
      booking_id: searchParams.get("booking_id") || undefined,
      requested_by: searchParams.get("requested_by") || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
