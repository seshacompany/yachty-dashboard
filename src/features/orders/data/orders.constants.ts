import type { TableHeader } from "@/types/typesLayouts";
import type {
  OrderCurrency,
  OrderPaymentStatus,
  OrderStatus,
} from "../types/orders.types";

export const ORDERS_TABLE_HEADERS: TableHeader[] = [
  { key: "order_number", label: "رقم الطلب" },
  { key: "buyer", label: "المشتري" },
  { key: "company", label: "الشركة البائعة" },
  { key: "total", label: "الإجمالي" },
  { key: "payment_status", label: "حالة الدفع" },
  { key: "status", label: "حالة الطلب" },
  { key: "created_at", label: "تاريخ الطلب" },
];

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  pending_payment: {
    label: "بانتظار الدفع",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  confirmed: {
    label: "مؤكد",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  processing: {
    label: "قيد التجهيز",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  shipped: {
    label: "تم الشحن",
    className:
      "bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800",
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

export const PAYMENT_STATUS_CONFIG: Record<
  OrderPaymentStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "قيد الانتظار",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  paid: {
    label: "مدفوع",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  failed: {
    label: "فشل الدفع",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const ORDER_STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "pending_payment", label: "بانتظار الدفع" },
  { value: "confirmed", label: "مؤكد" },
  { value: "processing", label: "قيد التجهيز" },
  { value: "shipped", label: "تم الشحن" },
  { value: "completed", label: "مكتمل" },
  { value: "failed", label: "فشل" },
];

export const ORDER_PAYMENT_STATUS_OPTIONS: {
  value: OrderPaymentStatus;
  label: string;
}[] = [
  { value: "pending", label: "قيد الانتظار" },
  { value: "paid", label: "مدفوع" },
  { value: "failed", label: "فشل الدفع" },
];

export const ORDER_CURRENCY_OPTIONS: { value: OrderCurrency; label: string }[] =
  [
    { value: "EGP", label: "جنيه مصري (EGP)" },
    { value: "USD", label: "دولار أمريكي (USD)" },
  ];
