export interface WalletBreakdown {
  currency: string;
  pending_balance: string;
  available_earnings: string;
  pending_withdrawals: string;
  pending_payouts: string;
  completed_payouts: string;
  active_payouts: string;
  available_balance: string;
}

export interface UserWallet {
  id: string;
  wallet_id: string;
  owner_user_id: string;
  currency: string;
  status: string;
  breakdown: WalletBreakdown;
}

export interface UserWalletsResponse {
  success: boolean;
  message: string;
  data: { wallets: Omit<UserWallet, "id">[] };
}

export interface WalletEarning {
  id: string;
  wallet_id: string;
  source_type: string;
  booking_id: string | null;
  order_id: string | null;
  amount: string;
  currency: string;
  status: string;
  available_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface EarningsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface UserWalletEarningsResponse {
  success: boolean;
  message: string;
  data: WalletEarning[];
  meta?: EarningsMeta;
}
