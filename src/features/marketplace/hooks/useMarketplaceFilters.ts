import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  EquipmentClass,
  MarketplaceProductStatus,
  MarketplaceProductsQueryParams,
} from "../types/marketplace.types";

const FILTER_KEYS = ["search", "user_id", "equipmentClass", "status"] as const;

export function useMarketplaceFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: MarketplaceProductsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      equipmentClass:
        (searchParams.get("equipmentClass") as EquipmentClass) || undefined,
      status:
        (searchParams.get("status") as MarketplaceProductStatus) || undefined,
      user_id: searchParams.get("user_id") || undefined,
      search: searchParams.get("search") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
