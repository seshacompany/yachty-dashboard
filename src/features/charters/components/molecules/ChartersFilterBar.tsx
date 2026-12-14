import { MapPin, Search, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import { CHARTER_STATUS_OPTIONS } from "../../data/charters.constants";
import { useChartersFilters } from "../../hooks/useChartersFilters";

type ChartersFilterBarProps = { totalCount?: number };

export function ChartersFilterBar({ totalCount }: ChartersFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useChartersFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="الرحلات البحرية (Charters)"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <DebouncedFilterInput paramKey="brand" placeholder="الماركة (Brand)..." icon={Search} />
        <DebouncedFilterInput paramKey="location" placeholder="الموقع / المارينا..." icon={MapPin} />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner ID)..." icon={UserSearch} />
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="جميع الحالات"
          allLabel="الكل (جميع الحالات)"
          options={CHARTER_STATUS_OPTIONS}
          onValueChange={(val) => setFilterParam("status", val)}
        />
      </div>
    </div>
  );
}
