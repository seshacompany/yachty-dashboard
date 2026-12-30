import { Hash, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  SECURITY_DEPOSIT_CURRENCY_OPTIONS,
  SECURITY_DEPOSIT_STATUS_OPTIONS,
} from "../../data/securityDeposits.constants";
import { useSecurityDepositsFilters } from "../../hooks/useSecurityDepositsFilters";

export function SecurityDepositsFilterBar({ totalCount }: { totalCount?: number }) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } = useSecurityDepositsFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader title="مبالغ التأمين (Security Deposits)" totalCount={totalCount} hasActiveFilters={hasActiveFilters} onReset={resetFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <FilterSelect value={searchParams.get("status") || "all"} placeholder="الحالة" allLabel="الكل (الحالة)" options={SECURITY_DEPOSIT_STATUS_OPTIONS} onValueChange={(v) => setFilterParam("status", v)} />
        <FilterSelect value={searchParams.get("currency") || "all"} placeholder="العملة" allLabel="الكل (العملة)" options={SECURITY_DEPOSIT_CURRENCY_OPTIONS} onValueChange={(v) => setFilterParam("currency", v)} />
        <DebouncedFilterInput paramKey="booking_id" placeholder="معرّف الحجز (Booking ID)..." icon={Hash} />
        <DebouncedFilterInput paramKey="renter_user_id" placeholder="معرّف المستأجر (Renter ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="owner_user_id" placeholder="معرّف المالك (Owner ID)..." icon={UserSearch} />
      </div>
    </div>
  );
}
