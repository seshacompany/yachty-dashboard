import { Briefcase, Mail, Plus, Search } from "lucide-react";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import { Button } from "@/shared/ui/button";

const FILTER_KEYS = ["staff_name", "email", "jobTitle", "status"] as const;
const STATUS_OPTIONS = [
  { value: "approved", label: "نشط (Approved)" },
  { value: "suspended", label: "موقوف (Suspended)" },
] as const;

interface StaffFilterBarProps {
  onAddNew: () => void;
  totalItems?: number;
}

export function StaffFilterBar({ onAddNew, totalItems }: StaffFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useUrlFilters(FILTER_KEYS);

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="إدارة الموظفين"
        totalCount={totalItems}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
        actions={
          <Button type="button" onClick={onAddNew} className="flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium cursor-pointer">
            <Plus className="size-4" /><span>إضافة موظف</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <DebouncedFilterInput paramKey="staff_name" placeholder="البحث بالاسم..." icon={Search} />
        <DebouncedFilterInput paramKey="email" placeholder="البحث بالبريد الإلكتروني..." icon={Mail} />
        <DebouncedFilterInput paramKey="jobTitle" placeholder="البحث بالمسمى الوظيفي..." icon={Briefcase} />
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="حالة الحساب"
          allLabel="جميع الحالات"
          options={STATUS_OPTIONS}
          onValueChange={(val) => setFilterParam("status", val)}
        />
      </div>
    </div>
  );
}
