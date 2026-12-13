import { Building2, RotateCcw, Search, UserSearch, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import {
  ORDER_CURRENCY_OPTIONS,
  ORDER_PAYMENT_STATUS_OPTIONS,
  ORDER_STATUS_OPTIONS,
} from "../../data/orders.constants";
import { useOrdersFilters } from "../../hooks/useOrdersFilters";

type OrdersFilterBarProps = {
  totalCount?: number;
};

export function OrdersFilterBar({ totalCount }: OrdersFilterBarProps) {
  const {
    searchParams,
    searchInput,
    setSearchInput,
    buyerIdInput,
    setBuyerIdInput,
    companyIdInput,
    setCompanyIdInput,
    hasActiveFilters,
    setFilterParam,
    resetFilters,
  } = useOrdersFilters();

  const currentStatus = searchParams.get("status") || "all";
  const currentPaymentStatus = searchParams.get("payment_status") || "all";
  const currentCurrency = searchParams.get("currency") || "all";

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
          الطلبات
          {totalCount !== undefined ? ` (${totalCount})` : ""}
        </h2>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs text-destructive hover:underline cursor-pointer self-start md:self-auto"
          >
            <RotateCcw size={13} />
            <span>إعادة تعيين</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <Search size={17} className="text-sidebar/60 dark:text-white/60 shrink-0" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="بحث برقم الطلب (ORD-...)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                setFilterParam("search", undefined);
              }}
              className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <Select
          value={currentStatus}
          onValueChange={(value) => setFilterParam("status", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="حالة الطلب" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (حالة الطلب)</SelectItem>
            {ORDER_STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentPaymentStatus}
          onValueChange={(value) => setFilterParam("payment_status", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="حالة الدفع" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (حالة الدفع)</SelectItem>
            {ORDER_PAYMENT_STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentCurrency}
          onValueChange={(value) => setFilterParam("currency", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="العملة" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (العملة)</SelectItem>
            {ORDER_CURRENCY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <UserSearch size={17} className="text-sidebar/60 dark:text-white/60 shrink-0" />
          <input
            type="text"
            value={buyerIdInput}
            onChange={(e) => setBuyerIdInput(e.target.value)}
            placeholder="معرّف المشتري (Buyer ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {buyerIdInput && (
            <button
              type="button"
              onClick={() => {
                setBuyerIdInput("");
                setFilterParam("buyer_user_id", undefined);
              }}
              className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <Building2 size={17} className="text-sidebar/60 dark:text-white/60 shrink-0" />
          <input
            type="text"
            value={companyIdInput}
            onChange={(e) => setCompanyIdInput(e.target.value)}
            placeholder="معرّف الشركة البائعة (Company ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {companyIdInput && (
            <button
              type="button"
              onClick={() => {
                setCompanyIdInput("");
                setFilterParam("user_company_id", undefined);
              }}
              className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
