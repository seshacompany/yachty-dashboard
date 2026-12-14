import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  PayoutCurrency,
  PayoutsQueryParams,
  PayoutStatus,
} from "../types/payouts.types";

const FILTER_KEYS = ["status", "currency", "wallet_id", "user_id"] as const;
const DEBOUNCE_MS = 400;

export type PayoutFilterKey = (typeof FILTER_KEYS)[number];

export function usePayoutsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlWalletId = searchParams.get("wallet_id") ?? "";
  const urlUserId = searchParams.get("user_id") ?? "";

  const [walletIdInput, setWalletIdInput] = useState(urlWalletId);
  const [userIdInput, setUserIdInput] = useState(urlUserId);

  useEffect(() => setWalletIdInput(urlWalletId), [urlWalletId]);
  useEffect(() => setUserIdInput(urlUserId), [urlUserId]);

  const setFilterParam = useCallback(
    (key: PayoutFilterKey, value: string | undefined) => {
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
    if (walletIdInput.trim() === urlWalletId) return;
    const timer = setTimeout(
      () => setFilterParam("wallet_id", walletIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [walletIdInput, urlWalletId, setFilterParam]);

  useEffect(() => {
    if (userIdInput.trim() === urlUserId) return;
    const timer = setTimeout(
      () => setFilterParam("user_id", userIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [userIdInput, urlUserId, setFilterParam]);

  const queryParams: PayoutsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as PayoutStatus) || undefined,
      currency: (searchParams.get("currency") as PayoutCurrency) || undefined,
      wallet_id: urlWalletId || undefined,
      user_id: urlUserId || undefined,
    }),
    [searchParams, urlWalletId, urlUserId],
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
    setWalletIdInput("");
    setUserIdInput("");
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
    walletIdInput,
    setWalletIdInput,
    userIdInput,
    setUserIdInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
