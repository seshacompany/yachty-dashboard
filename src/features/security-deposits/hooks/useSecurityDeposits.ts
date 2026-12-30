import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAdminSecurityDeposits, type SecurityDepositsQueryParams } from "../services/securityDeposits.service";

export const securityDepositsQueryKeys = {
  all: ["security-deposits"] as const,
  list: (params: SecurityDepositsQueryParams) => [...securityDepositsQueryKeys.all, "list", params] as const,
  detail: (id: string) => [...securityDepositsQueryKeys.all, "detail", id] as const,
};

export function useSecurityDeposits(params: SecurityDepositsQueryParams) {
  return useQuery({
    queryKey: securityDepositsQueryKeys.list(params),
    queryFn: () => getAdminSecurityDeposits(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
