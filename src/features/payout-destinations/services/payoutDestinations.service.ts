import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  PayoutDestinationDecisionPayload,
  PayoutDestinationDecisionResponse,
  PayoutDestinationsQueryParams,
  PayoutDestinationsResponse,
} from "../types/payoutDestinations.types";

const BASE_PATH = "/admin/payout-destinations";

export async function getPayoutDestinations(
  params: PayoutDestinationsQueryParams,
): Promise<PayoutDestinationsResponse> {
  const { data } = await Axios.get<PayoutDestinationsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function decidePayoutDestination(
  id: string,
  payload: PayoutDestinationDecisionPayload,
): Promise<PayoutDestinationDecisionResponse> {
  const { data } = await Axios.patch<PayoutDestinationDecisionResponse>(
    `${BASE_PATH}/${id}/decision`,
    payload,
  );
  return data;
}
