import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  CreateStaffPayload,
  StaffActionResponse,
  StaffQueryParams,
  StaffResponse,
  StaffSingleResponse,
  UpdateStaffPayload,
  UpdateStaffStatusPayload,
} from "../types";

const BASE_PATH = "/admin/staff";

export const getStaff = async (params: StaffQueryParams = {}): Promise<StaffResponse> => {
  const { data } = await Axios.get<StaffResponse>(BASE_PATH, { params: cleanQueryParams(params) });
  return data;
};

export const getStaffById = async (id: string): Promise<StaffSingleResponse> => {
  const { data } = await Axios.get<StaffSingleResponse>(`${BASE_PATH}/${id}`);
  return data;
};

export const createStaff = async (payload: CreateStaffPayload): Promise<StaffActionResponse> => {
  const { data } = await Axios.post<StaffActionResponse>(BASE_PATH, payload);
  return data;
};

export const updateStaff = async (id: string, payload: UpdateStaffPayload): Promise<StaffActionResponse> => {
  const { data } = await Axios.patch<StaffActionResponse>(`${BASE_PATH}/${id}`, payload);
  return data;
};

export const updateStaffStatus = async (id: string, payload: UpdateStaffStatusPayload): Promise<StaffActionResponse> => {
  const { data } = await Axios.patch<StaffActionResponse>(`${BASE_PATH}/${id}/status`, payload);
  return data;
};

export const deleteStaff = async (id: string): Promise<StaffActionResponse> => {
  const { data } = await Axios.delete<StaffActionResponse>(`${BASE_PATH}/${id}`);
  return data;
};
