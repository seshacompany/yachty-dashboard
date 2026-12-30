import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { RefundsQueryParams } from "../services/refunds.service";
import type { RefundCurrency, RefundReason, RefundStatus, RefundTargetType } from "../types/refunds.types";

const FILTER_KEYS = [
  "status",
  "currency",
  "reason",
  "target_type",
  "booking_id",
  "order_id",
  "security_deposit_id",
  "payment_id",
  "user_id",
] as const;

export function useRefundsFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: RefundsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as RefundStatus) || undefined,
      currency: (searchParams.get("currency") as RefundCurrency) || undefined,
      reason: (searchParams.get("reason") as RefundReason) || undefined,
      target_type: (searchParams.get("target_type") as RefundTargetType) || undefined,
      booking_id: searchParams.get("booking_id") || undefined,
      order_id: searchParams.get("order_id") || undefined,
      security_deposit_id: searchParams.get("security_deposit_id") || undefined,
      payment_id: searchParams.get("payment_id") || undefined,
      user_id: searchParams.get("user_id") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
