import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { SecurityDepositsQueryParams } from "../services/securityDeposits.service";
import type { SecurityDepositCurrency, SecurityDepositStatus } from "../types/securityDeposits.types";

const FILTER_KEYS = ["status", "currency", "booking_id", "renter_user_id", "owner_user_id"] as const;

export function useSecurityDepositsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: SecurityDepositsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as SecurityDepositStatus) || undefined,
      currency: (searchParams.get("currency") as SecurityDepositCurrency) || undefined,
      booking_id: searchParams.get("booking_id") || undefined,
      renter_user_id: searchParams.get("renter_user_id") || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
