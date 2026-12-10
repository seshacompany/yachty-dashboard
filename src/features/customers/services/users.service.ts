import { Axios } from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import { getAccessToken } from "@/lib/tokenStorage";
import type {
  GetUsersParams,
  RestoreUserResponse,
  UpdateUserStatusRequest,
  UpdateUserStatusResponse,
  UsersResponse,
} from "../types";

const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

export const getUsers = async (
  params: GetUsersParams = {},
): Promise<UsersResponse> => {
  const response = await Axios.get<UsersResponse>("/admin/users", {
    params: cleanQueryParams(params),
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const updateUserStatus = async (
  id: string,
  payload: UpdateUserStatusRequest,
): Promise<UpdateUserStatusResponse> => {
  const response = await Axios.patch<UpdateUserStatusResponse>(
    `/admin/users/${id}/status`,
    payload,
    { headers: getAuthHeaders() },
  );
  return response.data;
};

export const restoreUser = async (id: string): Promise<RestoreUserResponse> => {
  const response = await Axios.patch<RestoreUserResponse>(
    `/admin/users/${id}/restore`,
    undefined,
    { headers: getAuthHeaders() },
  );
  return response.data;
};

export const exportCustomersPdf = async (): Promise<Blob> => {
  const response = await Axios.get<Blob>("/admin/users/export", {
    responseType: "blob",
    headers: getAuthHeaders(),
  });
  return response.data;
};
