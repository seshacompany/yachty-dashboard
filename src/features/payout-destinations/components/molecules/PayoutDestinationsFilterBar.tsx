import { UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  PAYOUT_DESTINATION_CURRENCY_OPTIONS,
  VERIFICATION_STATUS_OPTIONS,
} from "../../data/payoutDestinations.constants";
import { usePayoutDestinationsFilters } from "../../hooks/usePayoutDestinationsFilters";

type Props = { totalCount?: number };

export function PayoutDestinationsFilterBar({ totalCount }: Props) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    usePayoutDestinationsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="وسائل السحب (Payout Destinations)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FilterSelect
          value={searchParams.get("verification_status") || "all"}
          placeholder="حالة التوثيق"
          allLabel="الكل (حالة التوثيق)"
          options={VERIFICATION_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("verification_status", v)}
        />
        <FilterSelect
          value={searchParams.get("currency") || "all"}
          placeholder="العملة"
          allLabel="الكل (العملة)"
          options={PAYOUT_DESTINATION_CURRENCY_OPTIONS}
          onValueChange={(v) => setFilterParam("currency", v)}
        />
        <DebouncedFilterInput paramKey="user_id" placeholder="معرّف صاحب الحساب (User ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
