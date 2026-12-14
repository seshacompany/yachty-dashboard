import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  PayoutCurrency,
  PayoutsQueryParams,
  PayoutStatus,
} from "../types/payouts.types";

const FILTER_KEYS = ["status", "currency", "wallet_id", "user_id"] as const;

export function usePayoutsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: PayoutsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as PayoutStatus) || undefined,
      currency: (searchParams.get("currency") as PayoutCurrency) || undefined,
      wallet_id: searchParams.get("wallet_id") || undefined,
      user_id: searchParams.get("user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
