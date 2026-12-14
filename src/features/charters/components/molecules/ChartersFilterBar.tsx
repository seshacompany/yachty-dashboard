import { MapPin, RotateCcw, Search, UserSearch, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { CHARTER_STATUS_OPTIONS } from "../../data/charters.constants";
import { useChartersFilters } from "../../hooks/useChartersFilters";

type ChartersFilterBarProps = {
  totalCount?: number;
};

export function ChartersFilterBar({ totalCount }: ChartersFilterBarProps) {
  const {
    searchParams,
    brandInput,
    setBrandInput,
    locationInput,
    setLocationInput,
    ownerIdInput,
    setOwnerIdInput,
    hasActiveFilters,
    setFilterParam,
    resetFilters,
  } = useChartersFilters();

  const currentStatus = searchParams.get("status") || "all";

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
          الرحلات البحرية (Charters)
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
        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <Search
            size={17}
            className="text-sidebar/60 dark:text-white/60 shrink-0"
          />
          <input
            type="text"
            value={brandInput}
            onChange={(e) => setBrandInput(e.target.value)}
            placeholder="الماركة (Brand)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {brandInput && (
            <button
              type="button"
              onClick={() => {
                setBrandInput("");
                setFilterParam("brand", undefined);
              }}
              className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
          <MapPin
            size={17}
            className="text-sidebar/60 dark:text-white/60 shrink-0"
          />
          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder="الموقع / المارينا..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {locationInput && (
            <button
              type="button"
              onClick={() => {
                setLocationInput("");
                setFilterParam("location", undefined);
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
            value={ownerIdInput}
            onChange={(e) => setOwnerIdInput(e.target.value)}
            placeholder="معرّف المالك (Owner ID)..."
            className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
          />
          {ownerIdInput && (
            <button
              type="button"
              onClick={() => {
                setOwnerIdInput("");
                setFilterParam("owner_user_id", undefined);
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
            <SelectValue placeholder="جميع الحالات" />
          </SelectTrigger>
          <SelectContent
            dir="rtl"
            className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
          >
            <SelectItem value="all">الكل (جميع الحالات)</SelectItem>
            {CHARTER_STATUS_OPTIONS.map((option) => (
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
