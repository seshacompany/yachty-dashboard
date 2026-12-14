import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  WithdrawalCurrency,
  WithdrawalRequestsQueryParams,
  WithdrawalStatus,
} from "../types/withdrawalRequests.types";

const FILTER_KEYS = ["status", "currency", "user_id"] as const;

export function useWithdrawalRequestsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: WithdrawalRequestsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as WithdrawalStatus) || undefined,
      currency:
        (searchParams.get("currency") as WithdrawalCurrency) || undefined,
      user_id: searchParams.get("user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
