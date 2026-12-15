import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getBookings } from "../services/bookings.service";
import type { BookingsQueryParams } from "../types/bookings.types";

export const bookingsQueryKeys = {
  all: ["bookings"] as const,
  lists: () => [...bookingsQueryKeys.all, "list"] as const,
  list: (params: BookingsQueryParams) => [...bookingsQueryKeys.lists(), params] as const,
  details: () => [...bookingsQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...bookingsQueryKeys.details(), id] as const,
};

export function useBookings(params: BookingsQueryParams) {
  return useQuery({
    queryKey: bookingsQueryKeys.list(params),
    queryFn: () => getBookings(params),
    placeholderData: keepPreviousData,
  });
}
