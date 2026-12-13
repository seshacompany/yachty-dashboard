import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  PaymentDetailsResponse,
  PaymentsQueryParams,
  PaymentsResponse,
} from "../types/payments.types";

const BASE_PATH = "/admin/payments";

export async function getPayments(
  params: PaymentsQueryParams,
): Promise<PaymentsResponse> {
  const { data } = await Axios.get<PaymentsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getPaymentById(
  id: string,
): Promise<PaymentDetailsResponse> {
  const { data } = await Axios.get<PaymentDetailsResponse>(
    `${BASE_PATH}/${id}`,
  );
  return data;
}
