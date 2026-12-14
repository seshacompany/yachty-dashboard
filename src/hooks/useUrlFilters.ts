import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlFilters<K extends string>(filterKeys: readonly K[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const hasActiveFilters = filterKeys.some((key) => searchParams.has(key));

  const setFilterParam = useCallback(
    (key: K, value: string | undefined, emptyValue = "all") => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const trimmed = value?.trim();
        if (trimmed && trimmed !== emptyValue) {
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
      for (const key of filterKeys) next.delete(key);
      next.set("page", "1");
      return next;
    });
  }, [filterKeys, setSearchParams]);

  return { searchParams, hasActiveFilters, setFilterParam, setPage, resetFilters };
}
