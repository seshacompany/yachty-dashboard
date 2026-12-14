import type { TableHeader } from "@/types/typesLayouts";
import type {
  PayoutDestinationCurrency,
  PayoutDestinationDecisionStatus,
  PayoutDestinationVerificationStatus,
} from "../types/payoutDestinations.types";

export const PAYOUT_DESTINATIONS_TABLE_HEADERS: TableHeader[] = [
  { key: "bank_holder", label: "البنك وصاحب الحساب" },
  { key: "destination_last4", label: "رقم الحساب / البطاقة" },
  { key: "currency_provider", label: "العملة والمزود" },
  { key: "user_id", label: "معرّف المستخدم" },
  { key: "verification_status", label: "حالة التوثيق" },
  { key: "created_at", label: "تاريخ الإضافة" },
  { key: "actions", label: "الإجراءات" },
];

export const VERIFICATION_STATUS_CONFIG: Record<
  PayoutDestinationVerificationStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "قيد المراجعة",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  verified: {
    label: "موثّق",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
  rejected: {
    label: "مرفوض",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30",
  },
};

export const VERIFICATION_STATUS_OPTIONS: {
  value: PayoutDestinationVerificationStatus;
  label: string;
}[] = [
  { value: "pending", label: "قيد المراجعة" },
  { value: "verified", label: "موثّق" },
  { value: "rejected", label: "مرفوض" },
];

export const PAYOUT_DESTINATION_CURRENCY_OPTIONS: {
  value: PayoutDestinationCurrency;
  label: string;
}[] = [
  { value: "EGP", label: "جنيه مصري (EGP)" },
  { value: "USD", label: "دولار أمريكي (USD)" },
];

export const PAYOUT_DESTINATION_DECISION_OPTIONS: {
  value: PayoutDestinationDecisionStatus;
  label: string;
}[] = [
  { value: "verified", label: "توثيق / قبول (Verified)" },
  { value: "rejected", label: "رفض (Rejected)" },
];
