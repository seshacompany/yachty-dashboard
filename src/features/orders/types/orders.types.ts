export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "processing"
  | "shipped"
  | "completed"
  | "failed";

export type OrderPaymentStatus = "pending" | "paid" | "failed";

export type OrderCurrency = "EGP" | "USD";

export interface OrderItem {
  id: string;
  product_id: string;
  product_name_snapshot: string;
  image_url?: string | null;
  unit_price: string;
  currency: OrderCurrency | string;
  quantity: number;
  line_total: string;
}

export interface OrderPartyProfile {
  full_name?: string | null;
}

export interface OrderPartyCompany {
  company_name?: string | null;
  registration_number?: string | null;
  address?: string | null;
}

export interface OrderParty {
  id: string;
  role: string;
  admin_type: string | null;
  email: string;
  phone: string | null;
  status: string;
  email_verified: boolean;
  email_verified_at?: string | null;
  approved_at?: string | null;
  suspended_at?: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  profile: OrderPartyProfile | null;
  company: OrderPartyCompany | null;
}

export interface OrderPaymentRecord {
  id: string;
  payment_type: string;
  booking_id: string | null;
  order_id: string;
  subscription_id: string | null;
  provider_code: string;
  amount: string;
  currency: string;
  status: OrderPaymentStatus | string;
  paid_at: string | null;
  billing_period_start: string | null;
  billing_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  buyer_user_id: string;
  user_company_id: string;
  status: OrderStatus;
  payment_status: OrderPaymentStatus;
  currency: OrderCurrency | string;
  subtotal: string;
  total: string;
  seller_fee_rate: string;
  seller_fee_amount: string;
  seller_net_amount: string;
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_notes: string | null;
  payment_expires_at: string | null;
  completed_at: string | null;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
  buyer: OrderParty | null;
  company: OrderParty | null;
  payments?: OrderPaymentRecord[];
}

export interface OrdersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface OrdersResponse {
  success: boolean;
  message: string;
  data: Order[];
  meta: OrdersMeta;
}

export interface OrderDetailsResponse {
  success: boolean;
  message: string;
  data: Order;
}

export interface OrdersQueryParams {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  payment_status?: OrderPaymentStatus;
  currency?: OrderCurrency;
  buyer_user_id?: string;
  user_company_id?: string;
  search?: string;
}
