import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  BoatSaleStatus,
  BoatSaleType,
  GetBoatSalesParams,
} from "../types";

const FILTER_KEYS = [
  "status",
  "sale_type",
  "brand",
  "location",
  "owner_user_id",
] as const;

export type BoatSaleFilterKey = (typeof FILTER_KEYS)[number];

export function useBoatSalesFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParams: GetBoatSalesParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as BoatSaleStatus) || undefined,
      sale_type: (searchParams.get("sale_type") as BoatSaleType) || undefined,
      brand: searchParams.get("brand") || undefined,
      location: searchParams.get("location") || undefined,
      owner_user_id: searchParams.get("owner_user_id") || undefined,
    }),
    [searchParams],
  );

  const hasActiveFilters = FILTER_KEYS.some((key) => searchParams.has(key));

  const setFilterParam = useCallback(
    (key: BoatSaleFilterKey, value: string | undefined) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== "all") {
          next.set(key, value);
        } else {
          next.delete(key);
        }
        next.set("page", "1");
        return next;
      });
    },
    [setSearchParams],
  );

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
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
