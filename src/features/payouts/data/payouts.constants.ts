import type { TableHeader } from "@/types/typesLayouts";
import type {
  PayoutCurrency,
  PayoutStatus,
  ReconcilePayoutStatus,
} from "../types/payouts.types";

export const PAYOUTS_TABLE_HEADERS: TableHeader[] = [
  { key: "amount", label: "المبلغ" },
  { key: "destination", label: "الحساب المستلم" },
  { key: "provider", label: "بوابة الدفع" },
  { key: "status", label: "الحالة" },
  { key: "date", label: "تاريخ المعالجة" },
  { key: "actions", label: "الإجراءات" },
];

export const PAYOUT_STATUS_CONFIG: Record<
  PayoutStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "قيد الانتظار",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  processing: {
    label: "جاري التنفيذ",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  completed: {
    label: "مكتمل",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  failed: {
    label: "فشل",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const PAYOUT_STATUS_OPTIONS: { value: PayoutStatus; label: string }[] = [
  { value: "pending", label: "قيد الانتظار" },
  { value: "processing", label: "جاري التنفيذ" },
  { value: "completed", label: "مكتمل" },
  { value: "failed", label: "فشل" },
];

export const PAYOUT_CURRENCY_OPTIONS: {
  value: PayoutCurrency;
  label: string;
}[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];

export const PAYOUT_RECONCILE_STATUS_OPTIONS: {
  value: ReconcilePayoutStatus;
  label: string;
}[] = [
  { value: "completed", label: "مكتمل (Completed)" },
  { value: "processing", label: "جاري التنفيذ (Processing)" },
  { value: "failed", label: "فشل التحويل (Failed)" },
];
