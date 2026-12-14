import type { TableHeader } from "@/types/typesLayouts";
import type {
  WithdrawalCurrency,
  WithdrawalDecisionStatus,
  WithdrawalStatus,
} from "../types/withdrawalRequests.types";

export const WITHDRAWAL_REQUESTS_TABLE_HEADERS: TableHeader[] = [
  { key: "amount", label: "المبلغ" },
  { key: "requester", label: "مقدم الطلب" },
  { key: "destination", label: "الحساب البنكي" },
  { key: "status", label: "الحالة" },
  { key: "created_at", label: "تاريخ الطلب" },
  { key: "actions", label: "الإجراءات" },
];

export const WITHDRAWAL_STATUS_CONFIG: Record<
  WithdrawalStatus,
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
};

export const WITHDRAWAL_STATUS_OPTIONS: {
  value: WithdrawalStatus;
  label: string;
}[] = [
  { value: "pending", label: "قيد المراجعة" },
  { value: "approved", label: "مقبول" },
  { value: "rejected", label: "مرفوض" },
];

export const WITHDRAWAL_CURRENCY_OPTIONS: {
  value: WithdrawalCurrency;
  label: string;
}[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];

export const WITHDRAWAL_DECISION_OPTIONS: {
  value: WithdrawalDecisionStatus;
  label: string;
}[] = [
  { value: "approved", label: "قبول الطلب (Approved)" },
  { value: "rejected", label: "رفض الطلب (Rejected)" },
];
