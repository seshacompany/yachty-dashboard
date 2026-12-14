import type { TableHeader } from "@/types/typesLayouts";
import type {
  CharterDecisionStatus,
  CharterStatus,
} from "../types/charters.types";

export const CHARTERS_TABLE_HEADERS: TableHeader[] = [
  { key: "yacht", label: "اليخت" },
  { key: "location_port", label: "الموقع وميناء الانطلاق" },
  { key: "capacity", label: "السعة" },
  { key: "daily_price", label: "السعر اليومي" },
  { key: "owner", label: "المالك" },
  { key: "status", label: "الحالة" },
  { key: "actions", label: "الإجراءات" },
];

export const CHARTER_STATUS_CONFIG: Record<
  CharterStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "قيد المراجعة",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  approved: {
    label: "مقبول",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  rejected: {
    label: "مرفوض",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
  suspended: {
    label: "موقوف",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const CHARTER_STATUS_OPTIONS: {
  value: CharterStatus;
  label: string;
}[] = [
  { value: "pending", label: "قيد المراجعة" },
  { value: "approved", label: "مقبول" },
  { value: "rejected", label: "مرفوض" },
  { value: "suspended", label: "موقوف" },
];

export const CHARTER_DECISION_OPTIONS: {
  value: CharterDecisionStatus;
  label: string;
}[] = [
  { value: "approved", label: "قبول الرحلة البحرية (Approved)" },
  { value: "rejected", label: "رفض الرحلة البحرية (Rejected)" },
  { value: "suspended", label: "إيقاف الرحلة البحرية (Suspended)" },
];
