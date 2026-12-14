import { useQuery } from "@tanstack/react-query";
import { getPayoutById } from "../services/payouts.service";
import { payoutsQueryKeys } from "./usePayouts";

export function usePayoutDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: payoutsQueryKeys.detail(id ?? ""),
    queryFn: () => getPayoutById(id as string),
    enabled: Boolean(id && enabled),
  });
}
