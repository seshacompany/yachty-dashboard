import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPayments } from "../services/payments.service";
import type { PaymentsQueryParams } from "../types/payments.types";

export const paymentsQueryKeys = {
  all: ["admin-payments"] as const,
  lists: () => [...paymentsQueryKeys.all, "list"] as const,
  list: (params: PaymentsQueryParams) =>
    [...paymentsQueryKeys.lists(), params] as const,
  details: () => [...paymentsQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...paymentsQueryKeys.details(), id] as const,
};

export function usePayments(params: PaymentsQueryParams) {
  return useQuery({
    queryKey: paymentsQueryKeys.list(params),
    queryFn: () => getPayments(params),
    placeholderData: keepPreviousData,
  });
}
