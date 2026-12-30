import { useQuery } from "@tanstack/react-query";
import { getAdminDepositDisputeById } from "../services/depositDisputes.service";
import { depositDisputesQueryKeys } from "./useDepositDisputes";

export function useDepositDisputeDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: depositDisputesQueryKeys.detail(id ?? ""),
    queryFn: () => getAdminDepositDisputeById(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 30_000,
  });
}
