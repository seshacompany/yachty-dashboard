import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  PaymentCurrency,
  PaymentsQueryParams,
  PaymentStatus,
  PaymentType,
} from "../types/payments.types";

const FILTER_KEYS = [
  "status",
  "payment_type",
  "currency",
  "provider_code",
  "payer_user_id",
] as const;

export function usePaymentsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: PaymentsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as PaymentStatus) || undefined,
      payment_type:
        (searchParams.get("payment_type") as PaymentType) || undefined,
      currency: (searchParams.get("currency") as PaymentCurrency) || undefined,
      provider_code: searchParams.get("provider_code") || undefined,
      payer_user_id: searchParams.get("payer_user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
