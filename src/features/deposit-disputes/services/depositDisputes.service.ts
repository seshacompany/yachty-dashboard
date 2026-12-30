import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  DepositDisputeDetailsResponse,
  DepositDisputesResponse,
  DisputeDecision,
  DisputeDecisionPayload,
  DisputeStatus,
} from "../types/depositDisputes.types";

export interface DepositDisputesQueryParams {
  page?: number;
  limit?: number;
  status?: DisputeStatus;
  decision?: DisputeDecision;
  owner_user_id?: string;
  security_deposit_id?: string;
  from_date?: string;
  to_date?: string;
}

export async function getAdminDepositDisputes(params: DepositDisputesQueryParams = {}): Promise<DepositDisputesResponse> {
  const { data } = await Axios.get<DepositDisputesResponse>("/admin/deposit-disputes", {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getAdminDepositDisputeById(id: string): Promise<DepositDisputeDetailsResponse> {
  const { data } = await Axios.get<DepositDisputeDetailsResponse>(`/admin/deposit-disputes/${id}`);
  return data;
}

export async function decideAdminDepositDispute(id: string, payload: DisputeDecisionPayload): Promise<DepositDisputeDetailsResponse> {
  const { data } = await Axios.patch<DepositDisputeDetailsResponse>(`/admin/deposit-disputes/${id}/decision`, payload);
  return data;
}
