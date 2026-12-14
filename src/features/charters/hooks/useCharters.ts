import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCharters } from "../services/charters.service";
import type { ChartersQueryParams } from "../types/charters.types";

export const chartersQueryKeys = {
  all: ["admin-charters"] as const,
  lists: () => [...chartersQueryKeys.all, "list"] as const,
  list: (params: ChartersQueryParams) =>
    [...chartersQueryKeys.lists(), params] as const,
  details: () => [...chartersQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...chartersQueryKeys.details(), id] as const,
};

export function useCharters(params: ChartersQueryParams) {
  return useQuery({
    queryKey: chartersQueryKeys.list(params),
    queryFn: () => getCharters(params),
    placeholderData: keepPreviousData,
  });
}
