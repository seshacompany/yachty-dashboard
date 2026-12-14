import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPayoutDestinations } from "../services/payoutDestinations.service";
import type { PayoutDestinationsQueryParams } from "../types/payoutDestinations.types";

export const payoutDestinationsQueryKeys = {
  all: ["payout-destinations"] as const,
  lists: () => [...payoutDestinationsQueryKeys.all, "list"] as const,
  list: (params: PayoutDestinationsQueryParams) =>
    [...payoutDestinationsQueryKeys.lists(), params] as const,
};

export function usePayoutDestinations(params: PayoutDestinationsQueryParams) {
  return useQuery({
    queryKey: payoutDestinationsQueryKeys.list(params),
    queryFn: () => getPayoutDestinations(params),
    placeholderData: keepPreviousData,
  });
}
