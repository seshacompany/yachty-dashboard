import { useQuery } from "@tanstack/react-query";
import { getAdminSecurityDepositById } from "../services/securityDeposits.service";
import { securityDepositsQueryKeys } from "./useSecurityDeposits";

export function useSecurityDepositDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: securityDepositsQueryKeys.detail(id ?? ""),
    queryFn: () => getAdminSecurityDepositById(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 30_000,
  });
}
