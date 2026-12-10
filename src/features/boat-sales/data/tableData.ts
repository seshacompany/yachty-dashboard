import type { TableHeader } from "@/types/typesLayouts";
import type {
  BoatSaleDecisionStatus,
  BoatSaleStatus,
  BoatSaleType,
} from "../types";

export const headers: TableHeader[] = [
  { key: "boat", label: "اليخت / المركب" },
  { key: "sale_type", label: "نوع البيع" },
  { key: "owner", label: "المالك / البائع" },
  { key: "specs_location", label: "المواصفات والموقع" },
  { key: "price", label: "السعر" },
  { key: "status", label: "الحالة" },
  { key: "actions", label: "الإجراء" },
];

export const boatSaleStatusValue: Record<BoatSaleStatus | string, string> = {
  pending_payment: "بانتظار الدفع",
  pending: "قيد المراجعة",
  approved: "مقبول",
  rejected: "مرفوض",
  suspended: "موقوف",
};

export const boatSaleStatusBadgeStyles: Record<
  BoatSaleStatus | string,
  string
> = {
  approved:
    "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  pending:
    "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
  pending_payment:
    "text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20",
  rejected:
    "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
  suspended: "text-destructive bg-destructive/10 border-destructive/25",
};

export const boatSaleTypeValue: Record<BoatSaleType | string, string> = {
  new: "جديد",
  used: "مستعمل",
};

export const boatSaleTypeBadgeStyles: Record<BoatSaleType | string, string> = {
  new: "text-info bg-info/15 border-info/30",
  used: "text-warning bg-warning/15 border-warning/30",
};

export const boatSaleStatusOptions: {
  label: string;
  value: BoatSaleStatus;
}[] = [
  { label: "بانتظار الدفع (pending_payment)", value: "pending_payment" },
  { label: "قيد المراجعة (pending)", value: "pending" },
  { label: "مقبول (approved)", value: "approved" },
  { label: "مرفوض (rejected)", value: "rejected" },
  { label: "موقوف (suspended)", value: "suspended" },
];

export const boatSaleTypeOptions: { label: string; value: BoatSaleType }[] = [
  { label: "جديد (new)", value: "new" },
  { label: "مستعمل (used)", value: "used" },
];

export const boatSaleDecisionOptions: {
  label: string;
  value: BoatSaleDecisionStatus;
}[] = [
  { label: "اعتماد وقبول (approved)", value: "approved" },
  { label: "رفض (rejected)", value: "rejected" },
  { label: "إيقاف (suspended)", value: "suspended" },
];
