import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  WithdrawalDecisionPayload,
  WithdrawalDecisionResponse,
  WithdrawalRequestDetailsResponse,
  WithdrawalRequestsQueryParams,
  WithdrawalRequestsResponse,
} from "../types/withdrawalRequests.types";

const BASE_PATH = "/admin/withdrawal-requests";

export async function getWithdrawalRequests(
  params: WithdrawalRequestsQueryParams,
): Promise<WithdrawalRequestsResponse> {
  const { data } = await Axios.get<WithdrawalRequestsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getWithdrawalRequestById(
  id: string,
): Promise<WithdrawalRequestDetailsResponse> {
  const { data } = await Axios.get<WithdrawalRequestDetailsResponse>(
    `${BASE_PATH}/${id}`,
  );
  return data;
}

export async function decideWithdrawalRequest(
  id: string,
  payload: WithdrawalDecisionPayload,
): Promise<WithdrawalDecisionResponse> {
  const { data } = await Axios.patch<WithdrawalDecisionResponse>(
    `${BASE_PATH}/${id}/decision`,
    payload,
  );
  return data;
}
