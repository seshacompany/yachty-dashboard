import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import { getAccessToken } from "@/lib/tokenStorage";
import type {
  GetRentalsParams,
  RentalDecisionPayload,
  RentalDecisionResponse,
  RentalsResponse,
} from "../types";

const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

export const getRentals = async (
  params: GetRentalsParams = {},
): Promise<RentalsResponse> => {
  const response = await Axios.get<RentalsResponse>("/admin/rentals", {
    params: cleanQueryParams(params),
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const updateRentalDecision = async (
  id: string,
  payload: RentalDecisionPayload,
): Promise<RentalDecisionResponse> => {
  const response = await Axios.patch<RentalDecisionResponse>(
    `/admin/rentals/${id}/decision`,
    payload,
    { headers: getAuthHeaders() },
  );
  return response.data;
};
