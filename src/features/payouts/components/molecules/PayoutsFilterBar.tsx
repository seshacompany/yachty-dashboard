import { RotateCcw, UserSearch, Wallet, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import {
  PAYOUT_CURRENCY_OPTIONS,
  PAYOUT_STATUS_OPTIONS,
} from "../../data/payouts.constants";
import { usePayoutsFilters } from "../../hooks/usePayoutsFilters";

type PayoutsFilterBarProps = {
  totalCount?: number;
};

export function PayoutsFilterBar({ totalCount }: PayoutsFilterBarProps) {
  const {
    searchParams,
    walletIdInput,
    setWalletIdInput,
    userIdInput,
    setUserIdInput,
    hasActiveFilters,
    setFilterParam,
    resetFilters,
  } = usePayoutsFilters();

  const currentStatus = searchParams.get("status") || "all";
  const currentCurrency = searchParams.get("currency") || "all";

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
          التحويلات المالية (Payouts)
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
            {PAYOUT_STATUS_OPTIONS.map((option) => (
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
            {PAYOUT_CURRENCY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <Wallet
            size={17}
            className="text-sidebar/60 dark:text-white/60 shrink-0"
          />
          <input
            type="text"
            value={walletIdInput}
            onChange={(e) => setWalletIdInput(e.target.value)}
            placeholder="معرّف المحفظة (Wallet ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {walletIdInput && (
            <button
              type="button"
              onClick={() => {
                setWalletIdInput("");
                setFilterParam("wallet_id", undefined);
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
            value={userIdInput}
            onChange={(e) => setUserIdInput(e.target.value)}
            placeholder="معرّف المستخدم (User ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {userIdInput && (
            <button
              type="button"
              onClick={() => {
                setUserIdInput("");
                setFilterParam("user_id", undefined);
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
