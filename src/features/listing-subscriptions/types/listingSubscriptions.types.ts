export type SubscriptionStatus =
  | "pending_payment"
  | "active"
  | "past_due"
  | "expired"
  | "cancelled";

export type SubscriptionTargetType = "boat_sale" | "marketplace_product";

export interface SubscriptionTarget {
  type: SubscriptionTargetType | string;
  id: string;
  title: string;
  listing_status: string;
  owner_user_id: string;
}

export interface SubscriptionOwner {
  id: string;
  email: string;
  status: string;
  company_name?: string | null;
  full_name?: string | null;
}

export interface SubscriptionPaymentRecord {
  id: string;
  amount: string;
  currency: string;
  fee_snapshot: string | null;
  billing_period_start: string | null;
  billing_period_end: string | null;
  status: string;
  provider_code: string;
  paid_at: string | null;
  created_at: string;
}

export interface ListingSubscription {
  id: string;
  target_type: SubscriptionTargetType;
  boat_sale_id: string | null;
  marketplace_product_id: string | null;
  monthly_fee: string;
  currency: string;
  paid_amount: string;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  next_payment_at: string | null;
  paid_at: string | null;
  target: SubscriptionTarget | null;
  created_at: string;
  updated_at: string;
  owner: SubscriptionOwner | null;
  payment_history?: SubscriptionPaymentRecord[];
}

export interface ListingSubscriptionsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface ListingSubscriptionsResponse {
  success: boolean;
  message: string;
  data: ListingSubscription[];
  meta: ListingSubscriptionsMeta;
}

export interface ListingSubscriptionDetailsResponse {
  success: boolean;
  message: string;
  data: ListingSubscription;
}

export interface ListingSubscriptionsQueryParams {
  page?: number;
  limit?: number;
  status?: SubscriptionStatus;
  target_type?: SubscriptionTargetType;
  owner_user_id?: string;
}
