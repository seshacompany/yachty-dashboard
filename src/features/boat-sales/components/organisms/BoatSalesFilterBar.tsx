import { MapPin, RotateCcw, Search, UserSearch } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import {
  boatSaleStatusOptions,
  boatSaleTypeOptions,
} from "../../data/tableData";
import { useBoatSalesFilters } from "../../hooks/useBoatSalesFilters";
import { DebouncedBoatSaleInput } from "../atoms/DebouncedBoatSaleInput";

type BoatSalesFilterBarProps = {
  totalCount?: number;
};

export function BoatSalesFilterBar({ totalCount }: BoatSalesFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useBoatSalesFilters();

  const currentStatus = searchParams.get("status") || "all";
  const currentSaleType = searchParams.get("sale_type") || "all";

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
          إدارة يخوت البيع
          {totalCount !== undefined ? ` (${totalCount})` : ""}
        </h2>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs text-destructive hover:underline cursor-pointer self-start md:self-auto"
          >
            <RotateCcw size={13} />
            <span>إعادة ضبط الفلاتر</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <DebouncedBoatSaleInput
          paramKey="brand"
          placeholder="البحث بالماركة (Brand)..."
          icon={Search}
        />

        <DebouncedBoatSaleInput
          paramKey="location"
          placeholder="البحث بالموقع (Location)..."
          icon={MapPin}
        />

        <DebouncedBoatSaleInput
          paramKey="owner_user_id"
          placeholder="معرف المالك (Owner ID)..."
          icon={UserSearch}
        />

        <Select
          value={currentSaleType}
          onValueChange={(value) => setFilterParam("sale_type", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="نوع البيع" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">جميع أنواع البيع</SelectItem>
            {boatSaleTypeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentStatus}
          onValueChange={(value) => setFilterParam("status", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="جميع الحالات" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">جميع الحالات</SelectItem>
            {boatSaleStatusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
