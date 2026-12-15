import type { TableHeader } from "@/types/typesLayouts";
import type {
  BookingCurrency,
  BookingListingType,
  BookingStatus,
} from "../types/bookings.types";

export const BOOKINGS_TABLE_HEADERS: TableHeader[] = [
  { key: "listing_type", label: "النوع" },
  { key: "listing", label: "اليخت / الرحلة" },
  { key: "dates", label: "المدة والتاريخ" },
  { key: "total", label: "الإجمالي" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الإنشاء" },
];

export const BOOKING_STATUS_CONFIG: Record<BookingStatus, { label: string; className: string }> = {
  pending_payment: { label: "بانتظار الدفع", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  confirmed: { label: "مؤكد", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  in_progress: { label: "قيد التنفيذ", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  completed: { label: "مكتمل", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  cancelled: { label: "ملغي", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
  payment_expired: { label: "انتهت مهلة الدفع", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
};

export const BOOKING_LISTING_TYPE_CONFIG: Record<BookingListingType, { label: string; className: string }> = {
  rental: { label: "إيجار يخت", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  charter: { label: "رحلة بحرية", className: "bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800" },
};

export const BOOKING_STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: "pending_payment", label: "بانتظار الدفع" },
  { value: "confirmed", label: "مؤكد" },
  { value: "in_progress", label: "قيد التنفيذ" },
  { value: "completed", label: "مكتمل" },
  { value: "cancelled", label: "ملغي" },
  { value: "payment_expired", label: "انتهت مهلة الدفع" },
];

export const BOOKING_LISTING_TYPE_OPTIONS: { value: BookingListingType; label: string }[] = [
  { value: "rental", label: "إيجار يخت" },
  { value: "charter", label: "رحلة بحرية" },
];

export const BOOKING_CURRENCY_OPTIONS: { value: BookingCurrency; label: string }[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];
