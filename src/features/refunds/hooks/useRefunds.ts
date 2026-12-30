import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAdminRefunds, type RefundsQueryParams } from "../services/refunds.service";

export const refundsQueryKeys = {
  all: ["refunds"] as const,
  list: (params: RefundsQueryParams) => [...refundsQueryKeys.all, "list", params] as const,
  detail: (id: string) => [...refundsQueryKeys.all, "detail", id] as const,
};

export function useRefunds(params: RefundsQueryParams) {
  return useQuery({
    queryKey: refundsQueryKeys.list(params),
    queryFn: () => getAdminRefunds(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
