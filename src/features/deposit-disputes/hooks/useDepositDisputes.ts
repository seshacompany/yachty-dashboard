import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAdminDepositDisputes, type DepositDisputesQueryParams } from "../services/depositDisputes.service";

export const depositDisputesQueryKeys = {
  all: ["deposit-disputes"] as const,
  list: (params: DepositDisputesQueryParams) => [...depositDisputesQueryKeys.all, "list", params] as const,
  detail: (id: string) => [...depositDisputesQueryKeys.all, "detail", id] as const,
};

export function useDepositDisputes(params: DepositDisputesQueryParams) {
  return useQuery({
    queryKey: depositDisputesQueryKeys.list(params),
    queryFn: () => getAdminDepositDisputes(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
