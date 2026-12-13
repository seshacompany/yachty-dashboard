import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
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

const DEBOUNCE_MS = 400;

export type PaymentFilterKey = (typeof FILTER_KEYS)[number];

export function usePaymentsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlPayerId = searchParams.get("payer_user_id") ?? "";
  const urlProviderCode = searchParams.get("provider_code") ?? "";

  const [payerIdInput, setPayerIdInput] = useState(urlPayerId);
  const [providerCodeInput, setProviderCodeInput] = useState(urlProviderCode);

  useEffect(() => setPayerIdInput(urlPayerId), [urlPayerId]);
  useEffect(() => setProviderCodeInput(urlProviderCode), [urlProviderCode]);

  const setFilterParam = useCallback(
    (key: PaymentFilterKey, value: string | undefined) => {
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
    if (payerIdInput.trim() === urlPayerId) return;
    const timer = setTimeout(
      () => setFilterParam("payer_user_id", payerIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [payerIdInput, urlPayerId, setFilterParam]);

  useEffect(() => {
    if (providerCodeInput.trim() === urlProviderCode) return;
    const timer = setTimeout(
      () => setFilterParam("provider_code", providerCodeInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [providerCodeInput, urlProviderCode, setFilterParam]);

  const queryParams: PaymentsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as PaymentStatus) || undefined,
      payment_type:
        (searchParams.get("payment_type") as PaymentType) || undefined,
      currency: (searchParams.get("currency") as PaymentCurrency) || undefined,
      provider_code: urlProviderCode || undefined,
      payer_user_id: urlPayerId || undefined,
    }),
    [searchParams, urlProviderCode, urlPayerId],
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
    setPayerIdInput("");
    setProviderCodeInput("");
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
    payerIdInput,
    setPayerIdInput,
    providerCodeInput,
    setProviderCodeInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
