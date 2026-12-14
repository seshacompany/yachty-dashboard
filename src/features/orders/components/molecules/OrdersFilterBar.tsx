import { Building2, Search, UserSearch } from "lucide-react";
import { DebouncedFilterInput } from "@/shared/components/DebouncedFilterInput";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { ManagementHeader } from "@/shared/components/ManagementHeader";
import {
  ORDER_CURRENCY_OPTIONS,
  ORDER_PAYMENT_STATUS_OPTIONS,
  ORDER_STATUS_OPTIONS,
} from "../../data/orders.constants";
import { useOrdersFilters } from "../../hooks/useOrdersFilters";

type OrdersFilterBarProps = { totalCount?: number };

export function OrdersFilterBar({ totalCount }: OrdersFilterBarProps) {
  const { searchParams, hasActiveFilters, setFilterParam, resetFilters } =
    useOrdersFilters();

  return (
    <div className="w-full flex flex-col gap-4">
      <ManagementHeader
        title="الطلبات"
        totalCount={totalCount}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <DebouncedFilterInput paramKey="search" placeholder="بحث برقم الطلب (ORD-...)..." icon={Search} />
        <FilterSelect
          value={searchParams.get("status") || "all"}
          placeholder="حالة الطلب"
          allLabel="الكل (حالة الطلب)"
          options={ORDER_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("status", v)}
        />
        <FilterSelect
          value={searchParams.get("payment_status") || "all"}
          placeholder="حالة الدفع"
          allLabel="الكل (حالة الدفع)"
          options={ORDER_PAYMENT_STATUS_OPTIONS}
          onValueChange={(v) => setFilterParam("payment_status", v)}
        />
        <FilterSelect
          value={searchParams.get("currency") || "all"}
          placeholder="العملة"
          allLabel="الكل (العملة)"
          options={ORDER_CURRENCY_OPTIONS}
          onValueChange={(v) => setFilterParam("currency", v)}
        />
        <DebouncedFilterInput paramKey="buyer_user_id" placeholder="معرّف المشتري (Buyer ID)..." icon={UserSearch} />
        <DebouncedFilterInput paramKey="user_company_id" placeholder="معرّف الشركة البائعة (Company ID)..." icon={Building2} />
      </div>
    </div>
  );
}
