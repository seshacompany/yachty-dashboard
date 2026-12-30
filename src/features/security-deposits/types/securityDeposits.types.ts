export type SecurityDepositStatus = "held" | "refunded" | "disputed" | "forfeited";
export type SecurityDepositCurrency = "EGP" | "USD";

export interface DepositUser {
  id: string;
  role: string;
  email: string | null;
  phone: string | null;
  profile?: { full_name?: string | null } | null;
  company?: { company_name?: string | null } | null;
}

export interface DepositBooking {
  id: string;
  renter_user_id: string;
  owner_user_id: string;
  listing_type: string;
  starts_on: string;
  ends_on: string;
  rental_days: number;
  status: string;
  currency: SecurityDepositCurrency;
  customer_total: string;
  deposit_amount: string;
  listing?: { brand?: string; model?: string; location?: string } | null;
  renter?: DepositUser | null;
  owner?: DepositUser | null;
}

export interface SecurityDeposit {
  id: string;
  booking_id: string;
  amount: string;
  currency: SecurityDepositCurrency;
  status: SecurityDepositStatus;
  owner_decision: string | null;
  owner_decided_at: string | null;
  refund_id: string | null;
  booking: DepositBooking | null;
  refund: { id: string; amount: string; currency: string; status: string; reason: string; note: string | null } | null;
  created_at: string;
  updated_at: string;
}

export interface SecurityDepositsMeta {
  page: number; limit: number; total: number; totalPages: number; hasPrev: boolean; hasNext: boolean;
}
export interface SecurityDepositsResponse { success: boolean; message: string; data: SecurityDeposit[]; meta: SecurityDepositsMeta; }
export interface SecurityDepositDetailsResponse { success: boolean; message: string; data: SecurityDeposit; }
