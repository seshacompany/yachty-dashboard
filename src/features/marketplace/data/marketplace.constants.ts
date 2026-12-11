import type { TableHeader } from "@/types/typesLayouts";
import type {
  EquipmentClass,
  MarketplaceDecisionStatus,
  MarketplaceProductStatus,
} from "../types/marketplace.types";

export const MARKETPLACE_TABLE_HEADERS: TableHeader[] = [
  { key: "product", label: "المنتج" },
  { key: "equipment_class", label: "الفئة" },
  { key: "price_stock", label: "السعر والمخزون" },
  { key: "seller", label: "البائع" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الإضافة" },
  { key: "actions", label: "الإجراءات" },
];

export const MARKETPLACE_STATUS_CONFIG: Record<
  MarketplaceProductStatus,
  { label: string; className: string }
> = {
  pending_payment: {
    label: "بانتظار الدفع",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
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

export const EQUIPMENT_CLASS_CONFIG: Record<
  EquipmentClass,
  { label: string; className: string }
> = {
  light: {
    label: "معدات خفيفة",
    className:
      "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800",
  },
  heavy: {
    label: "معدات ثقيلة",
    className:
      "bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800",
  },
};

export const MARKETPLACE_STATUS_OPTIONS: {
  value: MarketplaceProductStatus;
  label: string;
}[] = [
  { value: "pending_payment", label: "بانتظار الدفع" },
  { value: "pending", label: "قيد المراجعة" },
  { value: "approved", label: "مقبول" },
  { value: "rejected", label: "مرفوض" },
  { value: "suspended", label: "موقوف" },
];

export const EQUIPMENT_CLASS_OPTIONS: {
  value: EquipmentClass;
  label: string;
}[] = [
  { value: "light", label: "معدات خفيفة" },
  { value: "heavy", label: "معدات ثقيلة" },
];

export const MARKETPLACE_DECISION_OPTIONS: {
  value: MarketplaceDecisionStatus;
  label: string;
}[] = [
  { value: "approved", label: "قبول المنتج (Approved)" },
  { value: "rejected", label: "رفض المنتج (Rejected)" },
  { value: "suspended", label: "إيقاف المنتج (Suspended)" },
];
