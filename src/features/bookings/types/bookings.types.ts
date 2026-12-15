export type BookingStatus =
  | "pending_payment"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "payment_expired";

export type BookingListingType = "rental" | "charter";
export type BookingCurrency = "EGP" | "USD";

export interface BookingParty {
  id: string;
  role: string;
  email: string;
  phone: string | null;
  status: string;
  profile: { full_name?: string | null } | null;
  company: { company_name?: string | null } | null;
}

export interface BookingListing {
  type: BookingListingType | string;
  id: string;
  owner_user_id: string;
  boat_type: string;
  brand: string;
  model: string;
  location: string;
  image_url: string | null;
}

export interface BookingPaymentRecord {
  id: string;
  payment_type: string;
  provider_code: string;
  amount: string;
  currency: string;
  status: string;
  paid_at: string | null;
  created_at: string;
}

export interface Booking {
  id: string;
  renter_user_id: string;
  owner_user_id: string;
  listing_type: BookingListingType;
  boat_rental_id: string | null;
  yacht_charter_id: string | null;
  starts_on: string;
  ends_on: string;
  rental_days: number;
  status: BookingStatus;
  paid_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  currency: BookingCurrency | string;
  base_amount: string;
  renter_fee_rate: string;
  renter_fee_amount: string;
  customer_total: string;
  owner_fee_rate: string;
  owner_fee_amount: string;
  owner_net_amount: string;
  deposit_type: string | null;
  deposit_value: string | null;
  deposit_amount: string | null;
  listing: BookingListing | null;
  created_at: string;
  updated_at: string;
  renter: BookingParty | null;
  owner: BookingParty | null;
  payments?: BookingPaymentRecord[];
}

export interface BookingsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface BookingsResponse {
  success: boolean;
  message: string;
  data: Booking[];
  meta: BookingsMeta;
}

export interface BookingDetailsResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export interface BookingsQueryParams {
  page?: number;
  limit?: number;
  status?: BookingStatus;
  currency?: BookingCurrency;
  listing_type?: BookingListingType;
  renter_user_id?: string;
  owner_user_id?: string;
  boat_rental_id?: string;
  yacht_charter_id?: string;
}
