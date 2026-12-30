import type { TableHeader } from "@/types/typesLayouts";
import type { DisputeDecision, DisputeStatus } from "../types/depositDisputes.types";

export const DEPOSIT_DISPUTES_TABLE_HEADERS: TableHeader[] = [
  { key: "ids", label: "النزاع / التأمين" },
  { key: "owner", label: "المالك" },
  { key: "status", label: "الحالة" },
  { key: "decision", label: "القرار" },
  { key: "created_at", label: "تاريخ الإنشاء" },
  { key: "actions", label: "الإجراءات" },
];

export const DISPUTE_STATUS_CONFIG: Record<DisputeStatus, { label: string; className: string }> = {
  pending: { label: "قيد الانتظار", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  under_review: { label: "قيد المراجعة", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  resolved: { label: "تم الحل", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
};

export const DISPUTE_DECISION_CONFIG: Record<DisputeDecision, { label: string; desc: string; className: string }> = {
  full_refund: {
    label: "استرداد كامل للمستأجر",
    desc: "إرجاع مبلغ التأمين بالكامل (100%) إلى المستأجر",
    className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  no_refund: {
    label: "مصادرة لصالح المالك",
    desc: "مصادرة مبلغ التأمين وإضافته إلى محفظة المالك",
    className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const DISPUTE_STATUS_OPTIONS = Object.entries(DISPUTE_STATUS_CONFIG).map(([value, v]) => ({ value, label: v.label }));
export const DISPUTE_DECISION_OPTIONS = Object.entries(DISPUTE_DECISION_CONFIG).map(([value, v]) => ({ value, label: v.label }));
