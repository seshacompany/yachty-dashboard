import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  PayoutDestinationCurrency,
  PayoutDestinationsQueryParams,
  PayoutDestinationVerificationStatus,
} from "../types/payoutDestinations.types";

const FILTER_KEYS = ["verification_status", "currency", "user_id"] as const;

export function usePayoutDestinationsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: PayoutDestinationsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      verification_status:
        (searchParams.get("verification_status") as PayoutDestinationVerificationStatus) || undefined,
      currency:
        (searchParams.get("currency") as PayoutDestinationCurrency) || undefined,
      user_id: searchParams.get("user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
