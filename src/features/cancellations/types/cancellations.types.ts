export type CancellationStatus = "pending" | "accepted" | "rejected" | "withdrawn";

export interface CancellationParty {
  id: string;
  role: string;
  email: string;
  phone: string | null;
  status: string;
}

export interface CancellationBookingListing {
  type: "rental" | "charter" | string;
  id: string;
  owner_user_id: string;
  boat_type: string;
  brand: string;
  model: string;
  location: string;
  image_url: string | null;
}

export interface CancellationPriceBreakdown {
  currency: string;
  rental_days: number;
  daily_price: string;
  base_amount: string;
  renter_fee_rate: string;
  renter_fee_amount: string;
  customer_total: string;
  owner_fee_rate: string;
  owner_fee_amount: string;
  owner_net_amount: string;
  deposit_amount: string | null;
}

export interface CancellationBooking {
  id: string;
  renter_user_id: string;
  owner_user_id: string;
  listing_type: "rental" | "charter" | string;
  starts_on: string;
  ends_on: string;
  rental_days: number;
  group_size?: number | null;
  departure_time?: string | null;
  status: string;
  currency: string;
  price_breakdown: CancellationPriceBreakdown | null;
  listing: CancellationBookingListing | null;
}

export interface CancellationRequest {
  id: string;
  booking_id: string;
  requested_by: string;
  status: CancellationStatus;
  reason: string | null;
  decided_by: string | null;
  decided_at: string | null;
  base_cancellation_fee_rate: string | null;
  cancellation_fee_amount: string | null;
  refund_amount: string | null;
  booking: CancellationBooking | null;
  created_at: string;
  updated_at: string;
  requester: CancellationParty | null;
  decider: CancellationParty | null;
}

export interface CancellationsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface CancellationsResponse {
  success: boolean;
  message: string;
  data: CancellationRequest[];
  meta: CancellationsMeta;
}

export interface CancellationDetailsResponse {
  success: boolean;
  message: string;
  data: CancellationRequest;
}

export interface CancellationsQueryParams {
  page?: number;
  limit?: number;
  status?: CancellationStatus;
  booking_id?: string;
  requested_by?: string;
  owner_user_id?: string;
}
