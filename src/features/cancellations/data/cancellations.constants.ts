import type { TableHeader } from "@/types/typesLayouts";
import type { CancellationStatus } from "../types/cancellations.types";

export const CANCELLATIONS_TABLE_HEADERS: TableHeader[] = [
  { key: "listing", label: "اليخت / الرحلة" },
  { key: "requester", label: "مقدم الطلب" },
  { key: "dates", label: "تاريخ الحجز" },
  { key: "status", label: "الحالة" },
  { key: "fee_refund", label: "رسوم الإلغاء / الاسترداد" },
  { key: "created_at", label: "تاريخ الطلب" },
];

export const CANCELLATION_STATUS_CONFIG: Record<
  CancellationStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "قيد المراجعة",
    className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  accepted: {
    label: "مقبول",
    className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  rejected: {
    label: "مرفوض",
    className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
  withdrawn: {
    label: "مسحوب",
    className: "bg-muted text-muted-foreground border border-border",
  },
};

export const CANCELLATION_STATUS_OPTIONS: { value: CancellationStatus; label: string }[] = [
  { value: "pending", label: "قيد المراجعة" },
  { value: "accepted", label: "مقبول" },
  { value: "rejected", label: "مرفوض" },
  { value: "withdrawn", label: "مسحوب" },
];
