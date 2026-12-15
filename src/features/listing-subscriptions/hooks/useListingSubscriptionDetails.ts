import { useQuery } from "@tanstack/react-query";
import { getListingSubscriptionById } from "../services/listingSubscriptions.service";
import { listingSubscriptionsKeys } from "./useListingSubscriptions";

export function useListingSubscriptionDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: listingSubscriptionsKeys.detail(id ?? ""),
    queryFn: () => getListingSubscriptionById(id as string),
    enabled: Boolean(id && enabled),
  });
}
