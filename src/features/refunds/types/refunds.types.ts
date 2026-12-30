export type RefundStatus = "pending" | "processing" | "succeeded" | "failed";
export type RefundCurrency = "EGP" | "USD";
export type RefundTargetType = "booking" | "order" | "deposit";
export type RefundReason =
  | "early_cancellation"
  | "late_cancellation"
  | "deposit_return"
  | "deposit_dispute_refund"
  | "order_cancellation"
  | "other";

export interface Refund {
  id: string;
  payment_id: string;
  target_type: RefundTargetType;
  booking_id: string | null;
  order_id: string | null;
  security_deposit_id: string | null;
  amount: string;
  currency: RefundCurrency;
  reason: RefundReason;
  note: string | null;
  status: RefundStatus;
  created_at: string;
  updated_at: string;
}

export interface RefundsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface RefundsResponse {
  success: boolean;
  message: string;
  data: Refund[];
  meta: RefundsMeta;
}

export interface RefundDetailsResponse {
  success: boolean;
  message: string;
  data: Refund;
}
