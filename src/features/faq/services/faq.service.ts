import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  CreateFaqPayload,
  FaqActionResponse,
  FaqItem,
  FaqsData,
  FaqsQueryParams,
  UpdateFaqPayload,
} from "../types";

export const getFaqs = async (
  params: FaqsQueryParams = {},
): Promise<FaqsData> => {
  const response = await Axios.get<{ data: FaqsData }>("/admin/faqs", {
    params: cleanQueryParams(params),
  });
  return response.data.data;
};

export const getFaqById = async (id: string): Promise<FaqItem> => {
  const response = await Axios.get<{ data: FaqItem }>(`/admin/faqs/${id}`);
  return response.data.data;
};

export const createFaq = async (
  payload: CreateFaqPayload,
): Promise<FaqActionResponse> => {
  const response = await Axios.post<FaqActionResponse>("/admin/faqs", payload);
  return response.data;
};

export const updateFaq = async (
  id: string,
  payload: UpdateFaqPayload,
): Promise<FaqActionResponse> => {
  const response = await Axios.patch<FaqActionResponse>(
    `/admin/faqs/${id}`,
    payload,
  );
  return response.data;
};

export const deleteFaq = async (id: string): Promise<FaqActionResponse> => {
  const response = await Axios.delete<FaqActionResponse>(`/admin/faqs/${id}`);
  return response.data;
};
