import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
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

const DEBOUNCE_MS = 400;

export type OrderFilterKey = (typeof FILTER_KEYS)[number];

export function useOrdersFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlBuyerId = searchParams.get("buyer_user_id") ?? "";
  const urlCompanyId = searchParams.get("user_company_id") ?? "";

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [buyerIdInput, setBuyerIdInput] = useState(urlBuyerId);
  const [companyIdInput, setCompanyIdInput] = useState(urlCompanyId);

  useEffect(() => setSearchInput(urlSearch), [urlSearch]);
  useEffect(() => setBuyerIdInput(urlBuyerId), [urlBuyerId]);
  useEffect(() => setCompanyIdInput(urlCompanyId), [urlCompanyId]);

  const setFilterParam = useCallback(
    (key: OrderFilterKey, value: string | undefined) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const trimmed = value?.trim();
        if (trimmed && trimmed !== "all") {
          next.set(key, trimmed);
        } else {
          next.delete(key);
        }
        next.set("page", "1");
        return next;
      });
    },
    [setSearchParams],
  );

  useEffect(() => {
    if (searchInput.trim() === urlSearch) return;
    const timer = setTimeout(() => setFilterParam("search", searchInput), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, urlSearch, setFilterParam]);

  useEffect(() => {
    if (buyerIdInput.trim() === urlBuyerId) return;
    const timer = setTimeout(
      () => setFilterParam("buyer_user_id", buyerIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [buyerIdInput, urlBuyerId, setFilterParam]);

  useEffect(() => {
    if (companyIdInput.trim() === urlCompanyId) return;
    const timer = setTimeout(
      () => setFilterParam("user_company_id", companyIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [companyIdInput, urlCompanyId, setFilterParam]);

  const queryParams: OrdersQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as OrderStatus) || undefined,
      payment_status:
        (searchParams.get("payment_status") as OrderPaymentStatus) || undefined,
      currency: (searchParams.get("currency") as OrderCurrency) || undefined,
      buyer_user_id: urlBuyerId || undefined,
      user_company_id: urlCompanyId || undefined,
      search: urlSearch || undefined,
    }),
    [searchParams, urlSearch, urlBuyerId, urlCompanyId],
  );

  const hasActiveFilters = FILTER_KEYS.some((key) => searchParams.has(key));

  const setPage = useCallback(
    (newPage: number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", String(newPage));
        return next;
      });
    },
    [setSearchParams],
  );

  const resetFilters = useCallback(() => {
    setSearchInput("");
    setBuyerIdInput("");
    setCompanyIdInput("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const key of FILTER_KEYS) next.delete(key);
      next.set("page", "1");
      return next;
    });
  }, [setSearchParams]);

  return {
    queryParams,
    searchParams,
    searchInput,
    setSearchInput,
    buyerIdInput,
    setBuyerIdInput,
    companyIdInput,
    setCompanyIdInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
