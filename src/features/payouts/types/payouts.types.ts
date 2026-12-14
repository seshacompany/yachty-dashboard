export type PayoutStatus = "pending" | "processing" | "completed" | "failed";

export type ReconcilePayoutStatus = "processing" | "completed" | "failed";

export type PayoutCurrency = "EGP" | "USD";

export interface ReconcilePayoutPayload {
  status: ReconcilePayoutStatus;
  provider_payout_id?: string;
  failure_reason?: string;
}

export interface PayoutDestinationInfo {
  id: string;
  user_id: string;
  destination_type: "bank_account" | string;
  bank_name: string;
  account_holder: string;
  currency: PayoutCurrency | string;
  verification_status: "pending" | "verified" | "rejected" | string;
  provider_code: string;
  last4: string;
  is_default: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Payout {
  id: string;
  wallet_id: string;
  withdrawal_request_id: string | null;
  provider_code: string;
  provider_payout_id: string | null;
  amount: string;
  currency: PayoutCurrency | string;
  status: PayoutStatus;
  processed_at: string | null;
  failure_reason: string | null;
  destination_id: string | null;
  destination: PayoutDestinationInfo | null;
  created_at: string;
  updated_at: string;
}

export interface PayoutsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface PayoutsResponse {
  success: boolean;
  message: string;
  data: Payout[];
  meta: PayoutsMeta;
}

export interface PayoutDetailsResponse {
  success: boolean;
  message: string;
  data: Payout;
}

export interface PayoutReconcileResponse {
  success: boolean;
  message: string;
  data?: Payout;
}

export interface PayoutsQueryParams {
  page?: number;
  limit?: number;
  status?: PayoutStatus;
  currency?: PayoutCurrency;
  wallet_id?: string;
  user_id?: string;
}
