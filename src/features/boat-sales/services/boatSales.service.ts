import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import { getAccessToken } from "@/lib/tokenStorage";
import type {
  BoatSaleDecisionPayload,
  BoatSaleDecisionResponse,
  BoatSaleDetailsResponse,
  BoatSalesResponse,
  GetBoatSalesParams,
} from "../types";

const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

export const getBoatSales = async (
  params: GetBoatSalesParams = {},
): Promise<BoatSalesResponse> => {
  const response = await Axios.get<BoatSalesResponse>("/admin/boat-sales", {
    params: cleanQueryParams(params),
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const getBoatSaleById = async (
  id: string,
): Promise<BoatSaleDetailsResponse> => {
  const response = await Axios.get<BoatSaleDetailsResponse>(
    `/admin/boat-sales/${id}`,
    { headers: getAuthHeaders() },
  );
  return response.data;
};

export const submitBoatSaleDecision = async (
  id: string,
  payload: BoatSaleDecisionPayload,
): Promise<BoatSaleDecisionResponse> => {
  const response = await Axios.patch<BoatSaleDecisionResponse>(
    `/admin/boat-sales/${id}/decision`,
    payload,
    { headers: getAuthHeaders() },
  );
  return response.data;
};
