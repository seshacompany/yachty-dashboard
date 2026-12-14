export type CharterStatus = "pending" | "approved" | "rejected" | "suspended";

export type CharterDecisionStatus = "approved" | "rejected" | "suspended";

export interface CharterMediaFile {
  url: string;
  public_id: string;
}

export interface CharterOwnerProfile {
  full_name?: string | null;
  address?: string | null;
  identity_documents_submitted?: boolean;
}

export interface CharterOwnerCompany {
  company_name?: string | null;
  registration_number?: string | null;
  address?: string | null;
  identity_documents_submitted?: boolean;
}

export interface CharterOwner {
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
  profile: CharterOwnerProfile | null;
  company: CharterOwnerCompany | null;
}

export interface Charter {
  id: string;
  owner_user_id: string;
  status: CharterStatus;
  approved_by: string | null;
  approved_at: string | null;
  rejection_reason: string | null;
  published_at: string | null;
  boat_type: string;
  brand: string;
  model: string;
  year_built: number;
  max_passengers_day: number;
  max_passengers_overnight: number;
  length_ft: number;
  engine_count: number;
  horsepower_per_engine: number;
  cruising_speed_knots: number;
  max_speed_knots: number;
  cabins: number;
  berths: number;
  heads: number;
  location: string;
  equipment_features: string[];
  media: CharterMediaFile[];
  daily_price: number;
  currency: string;
  minimum_stay_days: number;
  crew: string[];
  crew_count: number;
  departure_port: string;
  routes: string[];
  catering_details: string | null;
  insurance_status: string | null;
  description: string | null;
  deposit_type: "percentage" | "fixed" | string | null;
  deposit_value: number | null;
  boat_license_images_submitted: boolean;
  boat_license_images: CharterMediaFile[];
  created_at: string;
  updated_at: string;
  owner: CharterOwner | null;
}

export interface ChartersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface ChartersResponse {
  success: boolean;
  message: string;
  data: Charter[];
  meta: ChartersMeta;
}

export interface CharterDetailsResponse {
  success: boolean;
  message: string;
  data: Charter;
}

export interface ChartersQueryParams {
  page?: number;
  limit?: number;
  status?: CharterStatus;
  owner_user_id?: string;
  brand?: string;
  location?: string;
}

export interface CharterDecisionPayload {
  status: CharterDecisionStatus;
  rejection_reason?: string;
}

export interface CharterDecisionResponse {
  success: boolean;
  message: string;
  data?: Charter;
}

export function getCharterOwnerName(owner: CharterOwner | null): string {
  if (!owner) return "—";
  if (owner.role === "company" && owner.company?.company_name) {
    return owner.company.company_name;
  }
  return (
    owner.company?.company_name ||
    owner.profile?.full_name ||
    owner.email ||
    "—"
  );
}
