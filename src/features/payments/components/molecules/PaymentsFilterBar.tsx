import { CreditCard, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  PAYMENT_CURRENCY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PAYMENT_TYPE_OPTIONS,
} from "../../data/payments.constants";
import { usePaymentsFilters } from "../../hooks/usePaymentsFilters";

type PaymentsFilterBarProps = { totalCount?: number };

export function PaymentsFilterBar({ totalCount }: PaymentsFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    usePaymentsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="عمليات الدفع"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="الحالة"
          allLabel="الكل (الحالة)"
          options={PAYMENT_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <FilterSelect
          value={searchParams.get("payment_type") || "all"}
          placeholder="نوع الدفعة"
          allLabel="الكل (نوع الدفعة)"
          options={PAYMENT_TYPE_OPTIONS}
          onValueChange={(v) => setFilterParam("payment_type", v)}
        />
        <FilterSelect
          value={searchParams.get("currency") || "all"}
          placeholder="العملة"
          allLabel="الكل (العملة)"
          options={PAYMENT_CURRENCY_OPTIONS}
          onValueChange={(v) => setFilterParam("currency", v)}
        />
        <DebouncedFilterInput paramKey="provider_code" placeholder="بوابة الدفع (مثل stripe)..." icon={CreditCard} />
        <DebouncedFilterInput paramKey="payer_user_id" placeholder="معرّف الدافع (Payer ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
