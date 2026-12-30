export type DisputeStatus = "pending" | "under_review" | "resolved";
export type DisputeDecision = "full_refund" | "no_refund";

export interface DisputeUser {
  id: string;
  role: string;
  email: string | null;
  phone: string | null;
  profile?: { full_name?: string | null } | null;
  company?: { company_name?: string | null } | null;
}

export interface DisputeFile { url: string; public_id: string; }

export interface DisputeDeposit {
  id: string;
  booking_id: string;
  amount: string;
  currency: string;
  status: string;
  owner_decision: string | null;
  refund_id: string | null;
}

export interface DepositDispute {
  id: string;
  security_deposit_id: string;
  owner_user_id: string;
  admin_user_id: string | null;
  reason: string;
  files_url: DisputeFile[] | null;
  status: DisputeStatus;
  decision_reason: string | null;
  decision: DisputeDecision | null;
  resolved_at: string | null;
  owner: DisputeUser | null;
  admin?: DisputeUser | null;
  security_deposit: DisputeDeposit | null;
  created_at: string;
  updated_at: string;
}

export interface DepositDisputesMeta {
  page: number; limit: number; total: number; totalPages: number; hasPrev: boolean; hasNext: boolean;
}
export interface DepositDisputesResponse { success: boolean; message: string; data: DepositDispute[]; meta: DepositDisputesMeta; }
export interface DepositDisputeDetailsResponse { success: boolean; message: string; data: DepositDispute; }
export interface DisputeDecisionPayload { decision: DisputeDecision; decision_reason: string; }
