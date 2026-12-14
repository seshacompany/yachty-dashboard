import { UserSearch, Wallet } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  PAYOUT_CURRENCY_OPTIONS,
  PAYOUT_STATUS_OPTIONS,
} from "../../data/payouts.constants";
import { usePayoutsFilters } from "../../hooks/usePayoutsFilters";

type Props = { totalCount?: number };

export function PayoutsFilterBar({ totalCount }: Props) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    usePayoutsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="التحويلات المالية (Payouts)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="الحالة"
          allLabel="الكل (الحالة)"
          options={PAYOUT_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <FilterSelect
          value={searchParams.get("currency") || "all"}
          placeholder="العملة"
          allLabel="الكل (العملة)"
          options={PAYOUT_CURRENCY_OPTIONS}
          onValueChange={(v) => setFilterParam("currency", v)}
        />
        <DebouncedFilterInput paramKey="wallet_id" placeholder="معرّف المحفظة (Wallet ID)..." icon={Wallet} />
        <DebouncedFilterInput paramKey="user_id" placeholder="معرّف المستخدم (User ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
