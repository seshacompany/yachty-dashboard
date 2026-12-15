import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  BookingDetailsResponse,
  BookingsQueryParams,
  BookingsResponse,
} from "../types/bookings.types";

const BASE_PATH = "/admin/bookings";

export async function getBookings(params: BookingsQueryParams): Promise<BookingsResponse> {
  const { data } = await Axios.get<BookingsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getBookingById(id: string): Promise<BookingDetailsResponse> {
  const { data } = await Axios.get<BookingDetailsResponse>(`${BASE_PATH}/${id}`);
  return data;
}
