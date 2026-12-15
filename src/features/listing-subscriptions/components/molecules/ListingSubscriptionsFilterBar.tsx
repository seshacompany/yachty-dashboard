import { UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  SUBSCRIPTION_STATUS_OPTIONS,
  SUBSCRIPTION_TARGET_OPTIONS,
} from "../../data/listingSubscriptions.constants";
import { useListingSubscriptionsFilters } from "../../hooks/useListingSubscriptionsFilters";

type Props = { totalCount?: number };

export function ListingSubscriptionsFilterBar({ totalCount }: Props) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useListingSubscriptionsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="اشتراكات الإدراج (Listing Subscriptions)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="الحالة"
          allLabel="الكل (الحالة)"
          options={SUBSCRIPTION_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <FilterSelect
          value={searchParams.get("target_type") || "all"}
          placeholder="النوع"
          allLabel="الكل (النوع)"
          options={SUBSCRIPTION_TARGET_OPTIONS}
          onValueChange={(v) => setFilterParam("target_type", v)}
        />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner UUID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
