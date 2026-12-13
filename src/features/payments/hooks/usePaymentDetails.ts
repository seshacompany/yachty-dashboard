import { useQuery } from "@tanstack/react-query";
import { getPaymentById } from "../services/payments.service";
import { paymentsQueryKeys } from "./usePayments";

export function usePaymentDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: paymentsQueryKeys.detail(id ?? ""),
    queryFn: () => getPaymentById(id as string),
    enabled: Boolean(id && enabled),
  });
}
