import { RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

type ManagementHeaderProps = {
  title: string;
  totalCount?: number;
  hasActiveFilters: boolean;
  onReset: () => void;
  actions?: ReactNode;
};

export function ManagementHeader({
  title,
  totalCount,
  hasActiveFilters,
  onReset,
  actions,
}: ManagementHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h2 className="text-xl font-bold text-navy dark:text-coastal-white shrink-0">
        {title}
        {totalCount !== undefined ? ` (${totalCount})` : ""}
      </h2>

      <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-destructive hover:underline cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>إعادة تعيين</span>
          </button>
        )}
        {actions}
      </div>
    </div>
  );
}
