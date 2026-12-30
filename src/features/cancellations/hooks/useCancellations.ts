import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCancellationRequests } from "../services/cancellations.service";
import type { CancellationsQueryParams } from "../types/cancellations.types";

export const cancellationsQueryKeys = {
  all: ["cancellations"] as const,
  lists: () => [...cancellationsQueryKeys.all, "list"] as const,
  list: (params: CancellationsQueryParams) => [...cancellationsQueryKeys.lists(), params] as const,
  details: () => [...cancellationsQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...cancellationsQueryKeys.details(), id] as const,
};

export function useCancellations(params: CancellationsQueryParams) {
  return useQuery({
    queryKey: cancellationsQueryKeys.list(params),
    queryFn: () => getCancellationRequests(params),
    placeholderData: keepPreviousData,
  });
}
