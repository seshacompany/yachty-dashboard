import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  PayoutDetailsResponse,
  PayoutReconcileResponse,
  PayoutsQueryParams,
  PayoutsResponse,
  ReconcilePayoutPayload,
} from "../types/payouts.types";

const BASE_PATH = "/admin/payouts";

export async function getPayouts(
  params: PayoutsQueryParams,
): Promise<PayoutsResponse> {
  const { data } = await Axios.get<PayoutsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getPayoutById(
  id: string,
): Promise<PayoutDetailsResponse> {
  const { data } = await Axios.get<PayoutDetailsResponse>(`${BASE_PATH}/${id}`);
  return data;
}

export async function reconcilePayout(
  id: string,
  payload: ReconcilePayoutPayload,
): Promise<PayoutReconcileResponse> {
  const trimmedPayoutId = payload.provider_payout_id?.trim();
  const trimmedFailureReason = payload.failure_reason?.trim();

  const cleanedBody: ReconcilePayoutPayload = {
    status: payload.status,
    ...(trimmedPayoutId ? { provider_payout_id: trimmedPayoutId } : {}),
    ...(payload.status === "failed" && trimmedFailureReason
      ? { failure_reason: trimmedFailureReason }
      : {}),
  };

  const { data } = await Axios.patch<PayoutReconcileResponse>(
    `${BASE_PATH}/${id}/reconcile`,
    cleanedBody,
  );
  return data;
}
