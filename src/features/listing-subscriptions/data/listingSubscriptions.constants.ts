import type { TableHeader } from "@/types/typesLayouts";
import type {
  SubscriptionStatus,
  SubscriptionTargetType,
} from "../types/listingSubscriptions.types";

export const SUBSCRIPTIONS_TABLE_HEADERS: TableHeader[] = [
  { key: "target_type", label: "النوع" },
  { key: "target", label: "الإعلان المرتبط" },
  { key: "owner", label: "المالك" },
  { key: "fees", label: "الرسوم والمدفوع" },
  { key: "period", label: "فترة الاشتراك" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الإنشاء" },
];

export const SUBSCRIPTION_STATUS_CONFIG: Record<
  SubscriptionStatus,
  { label: string; className: string }
> = {
  pending_payment: { label: "بانتظار الدفع", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30" },
  active: { label: "نشط", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30" },
  past_due: { label: "متأخر السداد", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
  expired: { label: "منتهي", className: "bg-muted text-muted-foreground border border-border" },
  cancelled: { label: "ملغي", className: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30" },
};

export const SUBSCRIPTION_TARGET_CONFIG: Record<
  SubscriptionTargetType,
  { label: string; className: string }
> = {
  boat_sale: { label: "يخت للبيع", className: "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800" },
  marketplace_product: { label: "منتج متجر", className: "bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800" },
};

export const SUBSCRIPTION_STATUS_OPTIONS: { value: SubscriptionStatus; label: string }[] = [
  { value: "pending_payment", label: "بانتظار الدفع" },
  { value: "active", label: "نشط" },
  { value: "past_due", label: "متأخر السداد" },
  { value: "expired", label: "منتهي" },
  { value: "cancelled", label: "ملغي" },
];

export const SUBSCRIPTION_TARGET_OPTIONS: { value: SubscriptionTargetType; label: string }[] = [
  { value: "boat_sale", label: "يخت للبيع" },
  { value: "marketplace_product", label: "منتج متجر" },
];
