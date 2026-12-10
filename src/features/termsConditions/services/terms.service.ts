import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  CreateTermPayload,
  TermActionResponse,
  TermItem,
  TermsData,
  TermsQueryParams,
  UpdateTermPayload,
} from "../types";

export const getTerms = async (
  params: TermsQueryParams = {},
): Promise<TermsData> => {
  const response = await Axios.get<{ data: TermsData }>("/admin/terms", {
    params: cleanQueryParams(params),
  });
  return response.data.data;
};

export const getTermById = async (id: string): Promise<TermItem> => {
  const response = await Axios.get<{ data: TermItem }>(`/admin/terms/${id}`);
  return response.data.data;
};

export const createTerm = async (
  payload: CreateTermPayload,
): Promise<TermActionResponse> => {
  const response = await Axios.post<TermActionResponse>(
    "/admin/terms",
    payload,
  );
  return response.data;
};

export const updateTerm = async (
  id: string,
  payload: UpdateTermPayload,
): Promise<TermActionResponse> => {
  const response = await Axios.patch<TermActionResponse>(
    `/admin/terms/${id}`,
    payload,
  );
  return response.data;
};

export const deleteTerm = async (id: string): Promise<TermActionResponse> => {
  const response = await Axios.delete<TermActionResponse>(
    `/admin/terms/${id}`,
  );
  return response.data;
};
