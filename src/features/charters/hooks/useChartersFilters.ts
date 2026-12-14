import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  ChartersQueryParams,
  CharterStatus,
} from "../types/charters.types";

const FILTER_KEYS = ["brand", "location", "owner_user_id", "status"] as const;
const DEBOUNCE_MS = 400;

export type CharterFilterKey = (typeof FILTER_KEYS)[number];

export function useChartersFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlBrand = searchParams.get("brand") ?? "";
  const urlLocation = searchParams.get("location") ?? "";
  const urlOwnerId = searchParams.get("owner_user_id") ?? "";

  const [brandInput, setBrandInput] = useState(urlBrand);
  const [locationInput, setLocationInput] = useState(urlLocation);
  const [ownerIdInput, setOwnerIdInput] = useState(urlOwnerId);

  useEffect(() => setBrandInput(urlBrand), [urlBrand]);
  useEffect(() => setLocationInput(urlLocation), [urlLocation]);
  useEffect(() => setOwnerIdInput(urlOwnerId), [urlOwnerId]);

  const setFilterParam = useCallback(
    (key: CharterFilterKey, value: string | undefined) => {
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
    if (brandInput.trim() === urlBrand) return;
    const timer = setTimeout(
      () => setFilterParam("brand", brandInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [brandInput, urlBrand, setFilterParam]);

  useEffect(() => {
    if (locationInput.trim() === urlLocation) return;
    const timer = setTimeout(
      () => setFilterParam("location", locationInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [locationInput, urlLocation, setFilterParam]);

  useEffect(() => {
    if (ownerIdInput.trim() === urlOwnerId) return;
    const timer = setTimeout(
      () => setFilterParam("owner_user_id", ownerIdInput),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [ownerIdInput, urlOwnerId, setFilterParam]);

  const queryParams: ChartersQueryParams = useMemo(
    () => ({
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      status: (searchParams.get("status") as CharterStatus) || undefined,
      brand: urlBrand || undefined,
      location: urlLocation || undefined,
      owner_user_id: urlOwnerId || undefined,
    }),
    [searchParams, urlBrand, urlLocation, urlOwnerId],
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
    setBrandInput("");
    setLocationInput("");
    setOwnerIdInput("");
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
    brandInput,
    setBrandInput,
    locationInput,
    setLocationInput,
    ownerIdInput,
    setOwnerIdInput,
    hasActiveFilters,
    setFilterParam,
    setPage,
    resetFilters,
  };
}
