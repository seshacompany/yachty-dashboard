import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  ListingSubscriptionsQueryParams,
  SubscriptionStatus,
  SubscriptionTargetType,
} from "../types/listingSubscriptions.types";

const FILTER_KEYS = ["status", "target_type", "owner_user_id"] as const;

export function useListingSubscriptionsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: ListingSubscriptionsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as SubscriptionStatus) || undefined,
      target_type:
        (searchParams.get("target_type") as SubscriptionTargetType) || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
