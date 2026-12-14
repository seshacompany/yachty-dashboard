import { UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  WITHDRAWAL_CURRENCY_OPTIONS,
  WITHDRAWAL_STATUS_OPTIONS,
} from "../../data/withdrawalRequests.constants";
import { useWithdrawalRequestsFilters } from "../../hooks/useWithdrawalRequestsFilters";

type Props = { totalCount?: number };

export function WithdrawalRequestsFilterBar({ totalCount }: Props) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useWithdrawalRequestsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="طلبات السحب (Withdrawal Requests)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="الحالة"
          allLabel="الكل (الحالة)"
          options={WITHDRAWAL_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <FilterSelect
          value={searchParams.get("currency") || "all"}
          placeholder="العملة"
          allLabel="الكل (العملة)"
          options={WITHDRAWAL_CURRENCY_OPTIONS}
          onValueChange={(v) => setFilterParam("currency", v)}
        />
        <DebouncedFilterInput paramKey="user_id" placeholder="معرّف صاحب الطلب (User ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
