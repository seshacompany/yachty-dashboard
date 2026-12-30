import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  SecurityDepositCurrency,
  SecurityDepositDetailsResponse,
  SecurityDepositsResponse,
  SecurityDepositStatus,
} from "../types/securityDeposits.types";

export interface SecurityDepositsQueryParams {
  page?: number;
  limit?: number;
  status?: SecurityDepositStatus;
  currency?: SecurityDepositCurrency;
  booking_id?: string;
  renter_user_id?: string;
  owner_user_id?: string;
}

export async function getAdminSecurityDeposits(params: SecurityDepositsQueryParams = {}): Promise<SecurityDepositsResponse> {
  const { data } = await Axios.get<SecurityDepositsResponse>("/admin/security-deposits", {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getAdminSecurityDepositById(id: string): Promise<SecurityDepositDetailsResponse> {
  const { data } = await Axios.get<SecurityDepositDetailsResponse>(`/admin/security-deposits/${id}`);
  return data;
}
