import { useQuery } from "@tanstack/react-query";
import { getWithdrawalRequestById } from "../services/withdrawalRequests.service";
import { withdrawalRequestsQueryKeys } from "./useWithdrawalRequests";

export function useWithdrawalRequestDetails(
  id: string | null,
  enabled: boolean,
) {
  return useQuery({
    queryKey: withdrawalRequestsQueryKeys.detail(id ?? ""),
    queryFn: () => getWithdrawalRequestById(id as string),
    enabled: Boolean(id && enabled),
  });
}
