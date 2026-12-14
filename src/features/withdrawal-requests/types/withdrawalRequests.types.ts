export type WithdrawalStatus = "pending" | "approved" | "rejected";

export type WithdrawalDecisionStatus = "approved" | "rejected";

export type WithdrawalCurrency = "EGP" | "USD";

export interface WithdrawalDestination {
  id: string;
  user_id: string;
  destination_type: "bank_account" | string;
  bank_name: string;
  account_holder: string;
  currency: WithdrawalCurrency | string;
  verification_status: "pending" | "verified" | "rejected" | string;
  provider_code: string;
  last4: string;
  is_default: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface WithdrawalRequesterProfile {
  full_name?: string | null;
}

export interface WithdrawalRequesterCompany {
  company_name?: string | null;
}

export interface WithdrawalRequester {
  id: string;
  role: string;
  admin_type?: string | null;
  email: string;
  phone: string | null;
  status: string;
  email_verified?: boolean;
  email_verified_at?: string | null;
  approved_at?: string | null;
  suspended_at?: string | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  profile: WithdrawalRequesterProfile | null;
  company: WithdrawalRequesterCompany | null;
}

export interface LinkedPayoutRecord {
  id: string;
  wallet_id?: string;
  withdrawal_request_id?: string;
  provider_code: string;
  provider_payout_id: string | null;
  amount: string;
  currency: WithdrawalCurrency | string;
  status: "completed" | "pending" | "failed" | string;
  processed_at: string | null;
  failure_reason: string | null;
  destination_id?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface WithdrawalRequest {
  id: string;
  wallet_id: string;
  requested_by: string;
  amount: string;
  currency: WithdrawalCurrency | string;
  status: WithdrawalStatus;
  destination_id: string | null;
  destination: WithdrawalDestination | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  requester: WithdrawalRequester | null;
  payout?: LinkedPayoutRecord | null;
}

export interface WithdrawalRequestsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface WithdrawalRequestsResponse {
  success: boolean;
  message: string;
  data: WithdrawalRequest[];
  meta: WithdrawalRequestsMeta;
}

export interface WithdrawalRequestDetailsResponse {
  success: boolean;
  message: string;
  data: WithdrawalRequest;
}

export interface WithdrawalRequestsQueryParams {
  page?: number;
  limit?: number;
  status?: WithdrawalStatus;
  currency?: WithdrawalCurrency;
  user_id?: string;
}

export interface WithdrawalDecisionPayload {
  status: WithdrawalDecisionStatus;
}

export interface WithdrawalDecisionResponse {
  success: boolean;
  message: string;
  data?: WithdrawalRequest;
}

export function getRequesterDisplayName(
  requester: WithdrawalRequester | null,
  requestedByFallback?: string | null,
): string {
  return (
    requester?.company?.company_name ||
    requester?.profile?.full_name ||
    requester?.email ||
    requestedByFallback ||
    "—"
  );
}
