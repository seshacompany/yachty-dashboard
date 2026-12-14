export type PayoutDestinationVerificationStatus =
  | "pending"
  | "verified"
  | "rejected";

export type PayoutDestinationDecisionStatus = "verified" | "rejected";

export type PayoutDestinationCurrency = "EGP" | "USD";

export interface PayoutDestination {
  id: string;
  user_id: string;
  destination_type: "bank_account" | string;
  bank_name: string;
  account_holder: string;
  currency: PayoutDestinationCurrency | string;
  verification_status: PayoutDestinationVerificationStatus;
  provider_code: string;
  last4: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface PayoutDestinationsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface PayoutDestinationsResponse {
  success: boolean;
  message: string;
  data: PayoutDestination[];
  meta: PayoutDestinationsMeta;
}

export interface PayoutDestinationsQueryParams {
  page?: number;
  limit?: number;
  currency?: PayoutDestinationCurrency;
  verification_status?: PayoutDestinationVerificationStatus;
  user_id?: string;
}

export interface PayoutDestinationDecisionPayload {
  verification_status: PayoutDestinationDecisionStatus;
}

export interface PayoutDestinationDecisionResponse {
  success: boolean;
  message: string;
  data?: PayoutDestination;
}

export function getDestinationTypeLabel(type: string): string {
  if (type === "bank_account") return "حساب بنكي";
  if (type === "card") return "بطاقة بنكية";
  if (type === "wallet") return "محفظة إلكترونية";
  return type || "—";
}
