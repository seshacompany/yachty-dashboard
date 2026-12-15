export interface PlatformFeeSettings {
  id: string;
  new_boat_under_50_ft: number;
  new_boat_50_ft_and_above: number;
  heavy_under_1000_usd: number;
  heavy_1000_to_5000_usd: number;
  heavy_5000_to_20000_usd: number;
  heavy_20000_usd_and_above: number;
  marketplace_seller_commission: number;
  rental_renter_commission: number;
  rental_owner_commission: number;
  late_cancellation_fee: number;
  created_at: string;
  updated_at: string;
}

export interface PlatformFeePayload {
  new_boat_under_50_ft: number;
  new_boat_50_ft_and_above: number;
  heavy_under_1000_usd: number;
  heavy_1000_to_5000_usd: number;
  heavy_5000_to_20000_usd: number;
  heavy_20000_usd_and_above: number;
  marketplace_seller_commission: number;
  rental_renter_commission: number;
  rental_owner_commission: number;
  late_cancellation_fee: number;
}

export interface PlatformFeeResponse {
  success: boolean;
  message: string;
  data: PlatformFeeSettings;
}
