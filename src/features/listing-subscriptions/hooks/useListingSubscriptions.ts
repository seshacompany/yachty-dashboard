import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getListingSubscriptions } from "../services/listingSubscriptions.service";
import type { ListingSubscriptionsQueryParams } from "../types/listingSubscriptions.types";

export const listingSubscriptionsKeys = {
  all: ["listing-subscriptions"] as const,
  lists: () => [...listingSubscriptionsKeys.all, "list"] as const,
  list: (params: ListingSubscriptionsQueryParams) =>
    [...listingSubscriptionsKeys.lists(), params] as const,
  details: () => [...listingSubscriptionsKeys.all, "detail"] as const,
  detail: (id: string) => [...listingSubscriptionsKeys.details(), id] as const,
};

export function useListingSubscriptions(params: ListingSubscriptionsQueryParams) {
  return useQuery({
    queryKey: listingSubscriptionsKeys.list(params),
    queryFn: () => getListingSubscriptions(params),
    placeholderData: keepPreviousData,
  });
}
