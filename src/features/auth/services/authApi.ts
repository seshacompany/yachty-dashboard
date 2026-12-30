import { Axios, SECOND_API_SECOND_URL } from "@/lib/axios";
import { getAccessToken } from "@/lib/tokenStorage";
import type { StaffMeResponse } from "@/features/employees/types";
import type {
  LoginPayload,
  LoginResponse,
  MeResponse,
  RefreshResponse,
  RequestOtpPayload,
  RequestOtpResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  VerifyOtpPayload,
  VerifyOtpResponse,
} from "@/types/auth";

export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const response = await Axios.post<LoginResponse>("/auth/login", payload);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<RefreshResponse> => {
    const response = await Axios.post<RefreshResponse>("/auth/refresh", {
      refresh_token: refreshToken,
    });
    return response.data;
  },

  getMe: async (): Promise<MeResponse> => {
    const response = await Axios.get<MeResponse>("/auth/me");
    return response.data;
  },

  getStaffMe: async (): Promise<StaffMeResponse> => {
    const response = await Axios.get<StaffMeResponse>("/admin/staff/me");
    return response.data;
  },

  logout: async (refreshToken?: string | null): Promise<void> => {
    const accessToken = getAccessToken();
    await Axios.post(
      "/auth/logout",
      refreshToken ? { refresh_token: refreshToken } : undefined,
      {
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : undefined,
      },
    );
  },

  logoutAll: async (): Promise<void> => {
    const accessToken = getAccessToken();
    await Axios.post("/auth/logout-all", undefined, {
      headers: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : undefined,
    });
  },

  requestForgotPasswordOtp: async (
    payload: RequestOtpPayload,
  ): Promise<RequestOtpResponse> => {
    const response = await Axios.post<RequestOtpResponse>(
      "/auth/forgot-password/request-otp",
      payload,
      { baseURL: SECOND_API_SECOND_URL },
    );
    return response.data;
  },

  verifyForgotPasswordOtp: async (
    payload: VerifyOtpPayload,
  ): Promise<VerifyOtpResponse> => {
    const response = await Axios.post<VerifyOtpResponse>(
      "/auth/forgot-password/verify-otp",
      payload,
    );
    return response.data;
  },

  resetPassword: async (
    payload: ResetPasswordPayload,
  ): Promise<ResetPasswordResponse> => {
    const response = await Axios.post<ResetPasswordResponse>(
      "/auth/reset-password",
      payload,
    );
    return response.data;
  },
};
