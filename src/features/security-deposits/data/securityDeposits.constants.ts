import type { TableHeader } from "@/types/typesLayouts";
import type { SecurityDepositCurrency, SecurityDepositStatus } from "../types/securityDeposits.types";

export const SECURITY_DEPOSITS_TABLE_HEADERS: TableHeader[] = [
  { key: "ids", label: "التأمين / الحجز" },
  { key: "renter", label: "المستأجر" },
  { key: "owner", label: "المالك" },
  { key: "amount", label: "المبلغ" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الإنشاء" },
];

export const SECURITY_DEPOSIT_STATUS_CONFIG: Record<SecurityDepositStatus, { label: string; className: string }> = {
  held: { label: "محتجز", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  refunded: { label: "تم الاسترداد", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  disputed: { label: "متنازع عليه", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  forfeited: { label: "مصادر", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
};

export const SECURITY_DEPOSIT_STATUS_OPTIONS = Object.entries(SECURITY_DEPOSIT_STATUS_CONFIG).map(([value, v]) => ({
  value,
  label: v.label,
}));

export const SECURITY_DEPOSIT_CURRENCY_OPTIONS: { value: SecurityDepositCurrency; label: string }[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];
