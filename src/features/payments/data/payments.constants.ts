import type { TableHeader } from "@/types/typesLayouts";
import type {
  PaymentCurrency,
  PaymentStatus,
  PaymentType,
} from "../types/payments.types";

export const PAYMENTS_TABLE_HEADERS: TableHeader[] = [
  { key: "payment_type", label: "نوع الدفعة" },
  { key: "amount", label: "المبلغ" },
  { key: "provider_code", label: "بوابة الدفع" },
  { key: "reference", label: "المرجع" },
  { key: "payer_user_id", label: "معرّف الدافع" },
  { key: "status", label: "الحالة" },
  { key: "date", label: "تاريخ الدفع / الإنشاء" },
];

export const PAYMENT_STATUS_BADGE_CONFIG: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  succeeded: {
    label: "ناجحة",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  pending: {
    label: "قيد الانتظار",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  failed: {
    label: "فاشلة",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const PAYMENT_TYPE_BADGE_CONFIG: Record<
  PaymentType,
  { label: string; className: string }
> = {
  listing_fee: {
    label: "رسوم إدراج",
    className:
      "bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800",
  },
  marketplace_order: {
    label: "طلب متجر",
    className:
      "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800",
  },
  rental_booking: {
    label: "حجز إيجار",
    className:
      "bg-teal-100 text-teal-800 border border-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800",
  },
};

export const PAYMENT_STATUS_OPTIONS: { value: PaymentStatus; label: string }[] =
  [
    { value: "succeeded", label: "ناجحة" },
    { value: "pending", label: "قيد الانتظار" },
    { value: "failed", label: "فاشلة" },
  ];

export const PAYMENT_TYPE_OPTIONS: { value: PaymentType; label: string }[] = [
  { value: "listing_fee", label: "رسوم إدراج" },
  { value: "marketplace_order", label: "طلب متجر" },
  { value: "rental_booking", label: "حجز إيجار" },
];

export const PAYMENT_CURRENCY_OPTIONS: {
  value: PaymentCurrency;
  label: string;
}[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];
