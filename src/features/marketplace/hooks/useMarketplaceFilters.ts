import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  EquipmentClass,
  MarketplaceProductStatus,
  MarketplaceProductsQueryParams,
} from "../types/marketplace.types";

const FILTER_KEYS = ["search", "user_id", "equipmentClass", "status"] as const;
const DEBOUNCE_MS = 400;

export type MarketplaceFilterKey = (typeof FILTER_KEYS)[number];

export function useMarketplaceFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlUserId = searchParams.get("user_id") ?? "";

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [userIdInput, setUserIdInput] = useState(urlUserId);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    setUserIdInput(urlUserId);
  }, [urlUserId]);

  const setFilterParam = useCallback(
    (key: MarketplaceFilterKey, value: string | undefined) => {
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
    const timer = setTimeout(() => {
      setFilterParam("search", searchInput);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, urlSearch, setFilterParam]);

  useEffect(() => {
    if (userIdInput.trim() === urlUserId) return;
    const timer = setTimeout(() => {
      setFilterParam("user_id", userIdInput);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [userIdInput, urlUserId, setFilterParam]);

  const queryParams: MarketplaceProductsQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      equipmentClass:
        (searchParams.get("equipmentClass") as EquipmentClass) || undefined,
      status:
        (searchParams.get("status") as MarketplaceProductStatus) || undefined,
      user_id: urlUserId || undefined,
      search: urlSearch || undefined,
    }),
    [searchParams, urlSearch, urlUserId],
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
    setUserIdInput("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const key of FILTER_KEYS) {
        next.delete(key);
      }
      next.set("page", "1");
      return next;
    });
  }, [setSearchParams]);

  return {
    queryParams,
    searchParams,
    searchInput,
    setSearchInput,
    userIdInput,
    setUserIdInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
