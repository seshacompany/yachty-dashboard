import { CreditCard, RotateCcw, UserSearch, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import {
  PAYMENT_CURRENCY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PAYMENT_TYPE_OPTIONS,
} from "../../data/payments.constants";
import { usePaymentsFilters } from "../../hooks/usePaymentsFilters";

type PaymentsFilterBarProps = {
  totalCount?: number;
};

export function PaymentsFilterBar({ totalCount }: PaymentsFilterBarProps) {
  const {
    searchParams,
    payerIdInput,
    setPayerIdInput,
    providerCodeInput,
    setProviderCodeInput,
    hasActiveFilters,
    setFilterParam,
    resetFilters,
  } = usePaymentsFilters();

  const currentStatus = searchParams.get("status") || "all";
  const currentType = searchParams.get("payment_type") || "all";
  const currentCurrency = searchParams.get("currency") || "all";

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
          عمليات الدفع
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <Select
          value={currentStatus}
          onValueChange={(value) => setFilterParam("status", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="الحالة" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (الحالة)</SelectItem>
            {PAYMENT_STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentType}
          onValueChange={(value) => setFilterParam("payment_type", value)}
        >
          <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
            <SelectValue placeholder="نوع الدفعة" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (نوع الدفعة)</SelectItem>
            {PAYMENT_TYPE_OPTIONS.map((option) => (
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
            {PAYMENT_CURRENCY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <CreditCard
            size={17}
            className="text-sidebar/60 dark:text-white/60 shrink-0"
          />
          <input
            type="text"
            value={providerCodeInput}
            onChange={(e) => setProviderCodeInput(e.target.value)}
            placeholder="بوابة الدفع (مثل stripe)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {providerCodeInput && (
            <button
              type="button"
              onClick={() => {
                setProviderCodeInput("");
                setFilterParam("provider_code", undefined);
              }}
              className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <UserSearch
            size={17}
            className="text-sidebar/60 dark:text-white/60 shrink-0"
          />
          <input
            type="text"
            value={payerIdInput}
            onChange={(e) => setPayerIdInput(e.target.value)}
            placeholder="معرّف الدافع (Payer ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {payerIdInput && (
            <button
              type="button"
              onClick={() => {
                setPayerIdInput("");
                setFilterParam("payer_user_id", undefined);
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
