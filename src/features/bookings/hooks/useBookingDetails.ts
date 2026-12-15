import { useQuery } from "@tanstack/react-query";
import { getBookingById } from "../services/bookings.service";
import { bookingsQueryKeys } from "./useBookings";

export function useBookingDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: bookingsQueryKeys.detail(id ?? ""),
    queryFn: () => getBookingById(id as string),
    enabled: Boolean(id && enabled),
  });
}
