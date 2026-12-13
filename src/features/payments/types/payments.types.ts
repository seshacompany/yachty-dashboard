export type PaymentStatus = "succeeded" | "pending" | "failed";

export type PaymentType =
  | "listing_fee"
  | "marketplace_order"
  | "rental_booking";

export type PaymentCurrency = "EGP" | "USD";

export interface Payment {
  id: string;
  payment_type: PaymentType | string;
  booking_id: string | null;
  order_id: string | null;
  subscription_id: string | null;
  provider_code: string;
  amount: string;
  currency: PaymentCurrency | string;
  status: PaymentStatus | string;
  paid_at: string | null;
  billing_period_start: string | null;
  billing_period_end: string | null;
  created_at: string;
  updated_at: string;
  payer_user_id: string | null;
  provider_payment_id: string | null;
  idempotency_key: string | null;
  fee_snapshot: string | null;
}

export interface PaymentWebhookEvent {
  id: string;
  provider_event_id: string;
  event_type: string;
  verified: boolean;
  processed_at: string | null;
  created_at: string;
}

export interface PaymentDetails extends Payment {
  webhook_events: PaymentWebhookEvent[];
}

export interface PaymentsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface PaymentsResponse {
  success: boolean;
  message: string;
  data: Payment[];
  meta: PaymentsMeta;
}

export interface PaymentDetailsResponse {
  success: boolean;
  message: string;
  data: PaymentDetails;
}

export interface PaymentsQueryParams {
  page?: number;
  limit?: number;
  status?: PaymentStatus;
  payment_type?: PaymentType;
  currency?: PaymentCurrency;
  payer_user_id?: string;
  provider_code?: string;
}

export function getPaymentReference(payment: Payment): {
  label: string;
  id: string;
} | null {
  if (payment.order_id) return { label: "طلب", id: payment.order_id };
  if (payment.subscription_id)
    return { label: "اشتراك", id: payment.subscription_id };
  if (payment.booking_id) return { label: "حجز", id: payment.booking_id };
  return null;
}
