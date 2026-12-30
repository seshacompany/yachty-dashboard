import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { DepositDisputesQueryParams } from "../services/depositDisputes.service";
import type { DisputeDecision, DisputeStatus } from "../types/depositDisputes.types";

const FILTER_KEYS = ["status", "decision", "owner_user_id", "security_deposit_id", "from_date", "to_date"] as const;

export function useDepositDisputesFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: DepositDisputesQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as DisputeStatus) || undefined,
      decision: (searchParams.get("decision") as DisputeDecision) || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
      security_deposit_id: searchParams.get("security_deposit_id") || undefined,
      from_date: searchParams.get("from_date") || undefined,
      to_date: searchParams.get("to_date") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
