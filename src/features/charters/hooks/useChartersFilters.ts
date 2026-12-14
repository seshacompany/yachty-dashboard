import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { ChartersQueryParams, CharterStatus } from "../types/charters.types";

const FILTER_KEYS = ["brand", "location", "owner_user_id", "status"] as const;

export function useChartersFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: ChartersQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as CharterStatus) || undefined,
      brand: searchParams.get("brand") || undefined,
      location: searchParams.get("location") || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
