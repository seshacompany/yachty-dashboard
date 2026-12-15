import type { TableHeader } from "@/types/typesLayouts";

export const WALLETS_TABLE_HEADERS: TableHeader[] = [
  { key: "currency", label: "العملة" },
  { key: "available_balance", label: "الرصيد المتاح" },
  { key: "available_earnings", label: "الأرباح المتاحة" },
  { key: "pending_balance", label: "الرصيد المعلق" },
  { key: "pending_withdrawals", label: "سحوبات معلقة" },
  { key: "completed_payouts", label: "تحويلات مكتملة" },
  { key: "status", label: "الحالة" },
];

export const EARNINGS_TABLE_HEADERS: TableHeader[] = [
  { key: "source_type", label: "المصدر" },
  { key: "amount", label: "المبلغ" },
  { key: "reference", label: "المرجع" },
  { key: "status", label: "الحالة" },
  { key: "available_at", label: "تاريخ الإتاحة" },
  { key: "created_at", label: "تاريخ الإنشاء" },
];

export const WALLET_STATUS_STYLES: Record<string, { label: string; className: string }> = {
  active: { label: "نشط", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  available: { label: "متاح", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  pending: { label: "معلق", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  suspended: { label: "موقوف", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
};
