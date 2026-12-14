import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  WithdrawalCurrency,
  WithdrawalRequestsQueryParams,
  WithdrawalStatus,
} from "../types/withdrawalRequests.types";

const FILTER_KEYS = ["status", "currency", "user_id"] as const;
const DEBOUNCE_MS = 400;

export type WithdrawalFilterKey = (typeof FILTER_KEYS)[number];

export function useWithdrawalRequestsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlUserId = searchParams.get("user_id") ?? "";
  const [userIdInput, setUserIdInput] = useState(urlUserId);

  useEffect(() => setUserIdInput(urlUserId), [urlUserId]);

  const setFilterParam = useCallback(
    (key: WithdrawalFilterKey, value: string | undefined) => {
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
    if (userIdInput.trim() === urlUserId) return;
    const timer = setTimeout(
      () => setFilterParam("user_id", userIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [userIdInput, urlUserId, setFilterParam]);

  const queryParams: WithdrawalRequestsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as WithdrawalStatus) || undefined,
      currency:
        (searchParams.get("currency") as WithdrawalCurrency) || undefined,
      user_id: urlUserId || undefined,
    }),
    [searchParams, urlUserId],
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
    userIdInput,
    setUserIdInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
