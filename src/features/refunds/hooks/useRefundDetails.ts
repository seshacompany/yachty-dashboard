import { useQuery } from "@tanstack/react-query";
import { getAdminRefundById } from "../services/refunds.service";
import { refundsQueryKeys } from "./useRefunds";

export function useRefundDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: refundsQueryKeys.detail(id ?? ""),
    queryFn: () => getAdminRefundById(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 30_000,
  });
}
