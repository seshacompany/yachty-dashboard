export type EquipmentClass = "light" | "heavy";

export type MarketplaceProductStatus =
  | "pending_payment"
  | "pending"
  | "approved"
  | "rejected"
  | "suspended";

export type MarketplaceDecisionStatus = "approved" | "rejected" | "suspended";

export interface ProductFile {
  url: string;
  public_id: string;
}

export interface ProductSellerProfile {
  full_name?: string | null;
}

export interface ProductSellerCompany {
  company_name: string;
  registration_number: string;
  address: string;
  identity_documents_submitted: boolean;
}

export interface ProductSeller {
  id: string;
  role: "company" | "user" | string;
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
  profile: ProductSellerProfile | null;
  company: ProductSellerCompany | null;
}

export interface MarketplaceProduct {
  id: string;
  user_id: string;
  equipment_class: EquipmentClass;
  name: string;
  description: string;
  price: number;
  currency: string;
  stock_quantity: number;
  files_url: ProductFile[];
  status: MarketplaceProductStatus;
  approved_by: string | null;
  approved_at: string | null;
  rejection_reason: string | null;
  cart_eligible: boolean;
  created_at: string;
  updated_at: string;
  seller: ProductSeller | null;
}

export interface MarketplaceProductsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface MarketplaceProductsResponse {
  success: boolean;
  message: string;
  data: MarketplaceProduct[];
  meta: MarketplaceProductsMeta;
}

export interface MarketplaceProductDetailsResponse {
  success: boolean;
  message: string;
  data: MarketplaceProduct;
}

export interface MarketplaceProductsQueryParams {
  page?: number;
  limit?: number;
  equipmentClass?: EquipmentClass;
  status?: MarketplaceProductStatus;
  user_id?: string;
  search?: string;
}

export interface MarketplaceDecisionPayload {
  status: MarketplaceDecisionStatus;
  rejection_reason?: string;
}

export interface MarketplaceDecisionResponse {
  success: boolean;
  message: string;
  data?: MarketplaceProduct;
}

export function getMarketplaceSellerName(seller: ProductSeller | null): string {
  if (!seller) return "—";
  if (seller.role === "company" && seller.company?.company_name) {
    return seller.company.company_name;
  }
  return (
    seller.company?.company_name ||
    seller.profile?.full_name ||
    seller.email ||
    "—"
  );
}
