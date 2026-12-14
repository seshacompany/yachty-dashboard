import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getWithdrawalRequests } from "../services/withdrawalRequests.service";
import type { WithdrawalRequestsQueryParams } from "../types/withdrawalRequests.types";

export const withdrawalRequestsQueryKeys = {
  all: ["withdrawal-requests"] as const,
  lists: () => [...withdrawalRequestsQueryKeys.all, "list"] as const,
  list: (params: WithdrawalRequestsQueryParams) =>
    [...withdrawalRequestsQueryKeys.lists(), params] as const,
  details: () => [...withdrawalRequestsQueryKeys.all, "detail"] as const,
  detail: (id: string) =>
    [...withdrawalRequestsQueryKeys.details(), id] as const,
};

export function useWithdrawalRequests(params: WithdrawalRequestsQueryParams) {
  return useQuery({
    queryKey: withdrawalRequestsQueryKeys.list(params),
    queryFn: () => getWithdrawalRequests(params),
    placeholderData: keepPreviousData,
  });
}
