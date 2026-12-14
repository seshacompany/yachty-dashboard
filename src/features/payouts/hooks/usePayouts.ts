import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPayouts } from "../services/payouts.service";
import type { PayoutsQueryParams } from "../types/payouts.types";

export const payoutsQueryKeys = {
  all: ["payouts"] as const,
  lists: () => [...payoutsQueryKeys.all, "list"] as const,
  list: (params: PayoutsQueryParams) =>
    [...payoutsQueryKeys.lists(), params] as const,
  details: () => [...payoutsQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...payoutsQueryKeys.details(), id] as const,
};

export function usePayouts(params: PayoutsQueryParams) {
  return useQuery({
    queryKey: payoutsQueryKeys.list(params),
    queryFn: () => getPayouts(params),
    placeholderData: keepPreviousData,
  });
}
