import { useMemo } from "react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type {
  OrderCurrency,
  OrderPaymentStatus,
  OrdersQueryParams,
  OrderStatus,
} from "../types/orders.types";

const FILTER_KEYS = [
  "search",
  "status",
  "payment_status",
  "currency",
  "buyer_user_id",
  "user_company_id",
] as const;

export function useOrdersFilters() {
  const { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  const queryParams: OrdersQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as OrderStatus) || undefined,
      payment_status:
        (searchParams.get("payment_status") as OrderPaymentStatus) || undefined,
      currency: (searchParams.get("currency") as OrderCurrency) || undefined,
      buyer_user_id: searchParams.get("buyer_user_id") || undefined,
      user_company_id: searchParams.get("user_company_id") || undefined,
      search: searchParams.get("search") || undefined,
    }),
    [searchParams],
  );

  return { queryParams, searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
