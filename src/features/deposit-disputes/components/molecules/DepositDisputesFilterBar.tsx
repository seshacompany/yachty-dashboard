import { Hash, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import { Input } from "@/shared/ui/input";
import { DISPUTE_DECISION_OPTIONS, DISPUTE_STATUS_OPTIONS } from "../../data/depositDisputes.constants";
import { useDepositDisputesFilters } from "../../hooks/useDepositDisputesFilters";

export function DepositDisputesFilterBar({ totalCount }: { totalCount?: number }) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } = useDepositDisputesFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader title="نزاعات مبالغ التأمين (Deposit Disputes)" totalCount={totalCount} hasActiveFilters={hasActiveFilters} onReset={resetFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <FilterSelect value={searchParams.get("status") || "all"} placeholder="الحالة" allLabel="الكل (الحالة)" options={DISPUTE_STATUS_OPTIONS} onValueChange={(v) => setFilterParam("status", v)} />
        <FilterSelect value={searchParams.get("decision") || "all"} placeholder="القرار" allLabel="الكل (القرار)" options={DISPUTE_DECISION_OPTIONS} onValueChange={(v) => setFilterParam("decision", v)} />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="security_deposit_id" placeholder="معرّف التأمين (Deposit ID)..." icon={Hash} />
        <Input type="date" aria-label="من تاريخ" value={searchParams.get("from_date") || ""} onChange={(e) => setFilterParam("from_date", e.target.value)} className="h-10 bg-background" />
        <Input type="date" aria-label="إلى تاريخ" value={searchParams.get("to_date") || ""} onChange={(e) => setFilterParam("to_date", e.target.value)} className="h-10 bg-background" />
      </div>
    </div>
  );
}
