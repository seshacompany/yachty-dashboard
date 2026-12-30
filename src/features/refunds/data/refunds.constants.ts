import type { TableHeader } from "@/types/typesLayouts";
import type { RefundCurrency, RefundReason, RefundStatus, RefundTargetType } from "../types/refunds.types";

export const REFUNDS_TABLE_HEADERS: TableHeader[] = [
  { key: "target", label: "النوع / المرجع" },
  { key: "payment_id", label: "معرّف الدفع" },
  { key: "amount", label: "المبلغ" },
  { key: "reason", label: "السبب" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الإنشاء" },
];

export const REFUND_STATUS_CONFIG: Record<RefundStatus, { label: string; className: string }> = {
  pending: { label: "قيد الانتظار", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  processing: { label: "جاري التنفيذ", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  succeeded: { label: "ناجح", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  failed: { label: "فشل", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
};

export const REFUND_TARGET_CONFIG: Record<RefundTargetType, { label: string; className: string }> = {
  booking: { label: "حجز", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  order: { label: "طلب", className: "bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800" },
  deposit: { label: "تأمين", className: "bg-teal-100 text-teal-800 border border-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800" },
};

export const REFUND_REASON_LABELS: Record<RefundReason, string> = {
  early_cancellation: "إلغاء مبكر",
  late_cancellation: "إلغاء متأخر",
  deposit_return: "استرداد تأمين",
  deposit_dispute_refund: "استرداد نزاع تأمين",
  order_cancellation: "إلغاء طلب",
  other: "أخرى",
};

export const REFUND_STATUS_OPTIONS = Object.entries(REFUND_STATUS_CONFIG).map(([value, v]) => ({ value, label: v.label }));
export const REFUND_TARGET_OPTIONS = Object.entries(REFUND_TARGET_CONFIG).map(([value, v]) => ({ value, label: v.label }));
export const REFUND_REASON_OPTIONS = Object.entries(REFUND_REASON_LABELS).map(([value, label]) => ({ value, label }));
export const REFUND_CURRENCY_OPTIONS: { value: RefundCurrency; label: string }[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];
