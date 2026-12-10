export type BoatSaleStatus =
  | "pending_payment"
  | "pending"
  | "approved"
  | "rejected"
  | "suspended";

export type BoatSaleDecisionStatus = "approved" | "rejected" | "suspended";

export type BoatSaleType = "new" | "used";

export type BoatSaleMedia = {
  url: string;
  public_id: string;
};

export type BoatSaleOwnerProfile = {
  full_name: string;
  address: string | null;
  identity_documents_submitted: boolean;
};

export type BoatSaleOwnerCompany = {
  company_name: string;
  registration_number: string | null;
  address: string | null;
  identity_documents_submitted: boolean;
};

export type BoatSaleOwner = {
  id: string;
  role: string;
  admin_type: string | null;
  email: string;
  phone: string | null;
  status: string;
  email_verified: boolean;
  email_verified_at: string | null;
  approved_at: string | null;
  suspended_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  profile: BoatSaleOwnerProfile | null;
  company: BoatSaleOwnerCompany | null;
};

export type BoatSaleItem = {
  id: string;
  owner_user_id: string;
  sale_type: BoatSaleType | string;
  status: BoatSaleStatus | string;
  approved_by: string | null;
  approved_at: string | null;
  rejection_reason: string | null;
  published_at: string | null;
  boat_type: string;
  brand: string;
  model: string;
  year_built: number;
  builder_shipyard: string | null;
  max_passengers: number;
  media: BoatSaleMedia[];
  length_ft: number;
  beam_ft: number | null;
  draft_ft: number | null;
  hull_material: string | null;
  hull_id_number: string | null;
  engine_count: number;
  horsepower_per_engine: number;
  engine_brand_model: string | null;
  fuel_type: string | null;
  engine_hours: number | null;
  fuel_tank_liters: number | null;
  water_tank_liters: number | null;
  cruising_speed_knots: number | null;
  max_speed_knots: number | null;
  cabins: number;
  berths: number | null;
  heads: number;
  location: string;
  equipment_features: string[];
  price: number;
  currency: string;
  negotiable: boolean;
  condition: string | null;
  previous_owners_count: number | null;
  last_service_date: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
  boat_license_images_submitted: boolean;
  boat_license_images: BoatSaleMedia[];
  owner: BoatSaleOwner;
};

export type BoatSalesMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
};

export type BoatSalesResponse = {
  success: boolean;
  message: string;
  data: BoatSaleItem[];
  meta: BoatSalesMeta;
};

export type BoatSaleDetailsResponse = {
  success: boolean;
  message: string;
  data: BoatSaleItem;
};

export type GetBoatSalesParams = {
  page?: number;
  limit?: number;
  status?: BoatSaleStatus;
  sale_type?: BoatSaleType;
  owner_user_id?: string;
  brand?: string;
  location?: string;
};

export type BoatSaleDecisionPayload = {
  status: BoatSaleDecisionStatus;
  rejection_reason?: string;
};

export type BoatSaleDecisionResponse = {
  success: boolean;
  message: string;
  data?: BoatSaleItem;
};

export function getBoatSaleOwnerName(owner?: BoatSaleOwner | null): string {
  if (!owner) return "—";
  if (owner.role === "company" && owner.company?.company_name) {
    return owner.company.company_name;
  }
  if (owner.profile?.full_name) {
    return owner.profile.full_name;
  }
  if (owner.company?.company_name) {
    return owner.company.company_name;
  }
  return owner.email || "—";
}
