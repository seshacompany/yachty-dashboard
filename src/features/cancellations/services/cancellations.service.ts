import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  CancellationDetailsResponse,
  CancellationsQueryParams,
  CancellationsResponse,
} from "../types/cancellations.types";

const BASE_PATH = "/admin/cancellation-requests";

export async function getCancellationRequests(
  params: CancellationsQueryParams,
): Promise<CancellationsResponse> {
  const { data } = await Axios.get<CancellationsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getCancellationRequestById(
  id: string,
): Promise<CancellationDetailsResponse> {
  const { data } = await Axios.get<CancellationDetailsResponse>(`${BASE_PATH}/${id}`);
  return data;
}
