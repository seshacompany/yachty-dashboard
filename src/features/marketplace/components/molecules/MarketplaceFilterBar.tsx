import { Search, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  EQUIPMENT_CLASS_OPTIONS,
  MARKETPLACE_STATUS_OPTIONS,
} from "../../data/marketplace.constants";
import { useMarketplaceFilters } from "../../hooks/useMarketplaceFilters";

type MarketplaceFilterBarProps = {
  totalCount?: number;
};

export function MarketplaceFilterBar({ totalCount }: MarketplaceFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useMarketplaceFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="منتجات المتجر المباشر"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <DebouncedFilterInput
          paramKey="search"
          placeholder="البحث باسم المنتج أو الوصف..."
          icon={Search}
        />
        <DebouncedFilterInput
          paramKey="user_id"
          placeholder="معرف البائع (User ID)..."
          icon={UserSearch}
        />
        <FilterSelect
          value={searchParams.get("equipmentClass") || "all"}
          placeholder="فئة المعدات"
          allLabel="جميع الفئات"
          options={EQUIPMENT_CLASS_OPTIONS}
          onValueChange={(val) => setFilterParam("equipmentClass", val)}
        />
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="جميع الحالات"
          allLabel="جميع الحالات"
          options={MARKETPLACE_STATUS_OPTIONS}
          onValueChange={(val) => setFilterParam("status", val)}
        />
      </div>
    </div>
  );
}
