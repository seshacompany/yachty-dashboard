import type { PlatformFeePayload } from "../types/platformFees.types";

export interface FeeFieldConfig {
  key: keyof PlatformFeePayload;
  label: string;
  unit: string;
  step?: string;
}

export const BOAT_LISTING_FEE_FIELDS: FeeFieldConfig[] = [
  { key: "new_boat_under_50_ft", label: "يخت جديد أقل من 50 قدم", unit: "EGP" },
  { key: "new_boat_50_ft_and_above", label: "يخت جديد 50 قدم فأكثر", unit: "EGP" },
];

export const HEAVY_EQUIPMENT_FEE_FIELDS: FeeFieldConfig[] = [
  { key: "heavy_under_1000_usd", label: "معدات أقل من 1,000 دولار", unit: "EGP" },
  { key: "heavy_1000_to_5000_usd", label: "معدات من 1,000 إلى 5,000 دولار", unit: "EGP" },
  { key: "heavy_5000_to_20000_usd", label: "معدات من 5,000 إلى 20,000 دولار", unit: "EGP" },
  { key: "heavy_20000_usd_and_above", label: "معدات 20,000 دولار فأكثر", unit: "EGP" },
];

export const COMMISSION_FEE_FIELDS: FeeFieldConfig[] = [
  { key: "marketplace_seller_commission", label: "عمولة بائع المتجر المباشر", unit: "%", step: "0.1" },
  { key: "rental_renter_commission", label: "عمولة المستأجر", unit: "%", step: "0.1" },
  { key: "rental_owner_commission", label: "عمولة مالك اليخت", unit: "%", step: "0.1" },
  { key: "late_cancellation_fee", label: "غرامة الإلغاء المتأخر", unit: "%", step: "0.1" },
];
