import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  RefundCurrency,
  RefundDetailsResponse,
  RefundReason,
  RefundsResponse,
  RefundStatus,
  RefundTargetType,
} from "../types/refunds.types";

export interface RefundsQueryParams {
  page?: number;
  limit?: number;
  status?: RefundStatus;
  currency?: RefundCurrency;
  reason?: RefundReason;
  target_type?: RefundTargetType;
  booking_id?: string;
  order_id?: string;
  security_deposit_id?: string;
  payment_id?: string;
  user_id?: string;
}

export async function getAdminRefunds(params: RefundsQueryParams = {}): Promise<RefundsResponse> {
  const { data } = await Axios.get<RefundsResponse>("/admin/refunds", {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getAdminRefundById(id: string): Promise<RefundDetailsResponse> {
  const { data } = await Axios.get<RefundDetailsResponse>(`/admin/refunds/${id}`);
  return data;
}
