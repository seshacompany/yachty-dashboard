import { Hash, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  REFUND_CURRENCY_OPTIONS,
  REFUND_REASON_OPTIONS,
  REFUND_STATUS_OPTIONS,
  REFUND_TARGET_OPTIONS,
} from "../../data/refunds.constants";
import { useRefundsFilters } from "../../hooks/useRefundsFilters";

const ID_FILTERS = [
  { key: "booking_id", placeholder: "معرّف الحجز (Booking ID)...", icon: Hash },
  { key: "order_id", placeholder: "معرّف الطلب (Order ID)...", icon: Hash },
  { key: "security_deposit_id", placeholder: "معرّف التأمين (Deposit ID)...", icon: Hash },
  { key: "payment_id", placeholder: "معرّف الدفع (Payment ID)...", icon: Hash },
  { key: "user_id", placeholder: "معرّف المستخدم (User ID)...", icon: UserSearch },
] as const;

export function RefundsFilterBar({ totalCount }: { totalCount?: number }) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } = useRefundsFilters();
  const selects = [
    { key: "status", placeholder: "الحالة", allLabel: "الكل (الحالة)", options: REFUND_STATUS_OPTIONS },
    { key: "currency", placeholder: "العملة", allLabel: "الكل (العملة)", options: REFUND_CURRENCY_OPTIONS },
    { key: "target_type", placeholder: "النوع", allLabel: "الكل (النوع)", options: REFUND_TARGET_OPTIONS },
    { key: "reason", placeholder: "السبب", allLabel: "الكل (السبب)", options: REFUND_REASON_OPTIONS },
  ] as const;

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader title="المبالغ المستردة (Refunds)" totalCount={totalCount} hasActiveFilters={hasActiveFilters} onReset={resetFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {selects.map((f) => (
          <FilterSelect key={f.key} value={searchParams.get(f.key) || "all"} placeholder={f.placeholder} allLabel={f.allLabel} options={f.options} onValueChange={(v) => setFilterParam(f.key, v)} />
        ))}
        {ID_FILTERS.map((f) => (
          <DebouncedFilterInput key={f.key} paramKey={f.key} placeholder={f.placeholder} icon={f.icon} />
        ))}
      </div>
    </div>
  );
}
