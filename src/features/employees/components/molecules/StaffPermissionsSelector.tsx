import { ShieldCheck } from "lucide-react";
import { Label } from "@/shared/ui/label";
import { Checkbox } from "@/ui/checkbox";
import {
  STAFF_PERMISSIONS,
  STAFF_PERMISSION_LABELS,
  type StaffPermission,
} from "../../types/staff.types";

type StaffPermissionsSelectorProps = {
  idPrefix: string;
  selectedPermissions: StaffPermission[];
  disabled?: boolean;
  errorMessage?: string;
  onToggle: (permission: StaffPermission) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
};

export function StaffPermissionsSelector({
  idPrefix,
  selectedPermissions,
  disabled = false,
  errorMessage,
  onToggle,
  onSelectAll,
  onClearAll,
}: StaffPermissionsSelectorProps) {
  return (
    <div className="space-y-3 rounded-xl border border-sidebar/10 dark:border-white/10 p-4 bg-muted/20 dark:bg-popover-dark/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4.5 text-primary" />
          <Label className="text-sm font-bold text-sidebar dark:text-white">
            صلاحيات الموظف <span className="text-destructive">*</span>
          </Label>
          <span className="text-xs text-sidebar/60 dark:text-white/60">
            ({selectedPermissions.length} من {STAFF_PERMISSIONS.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            disabled={disabled}
            className="text-xs font-medium text-primary hover:underline cursor-pointer"
          >
            تحديد الكل
          </button>
          <span className="text-sidebar/30 dark:text-white/30">|</span>
          <button
            type="button"
            onClick={onClearAll}
            disabled={disabled}
            className="text-xs font-medium text-destructive hover:underline cursor-pointer"
          >
            إلغاء التحديد
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto pe-1 pt-1">
        {STAFF_PERMISSIONS.map((perm) => {
          const isChecked = selectedPermissions.includes(perm);
          const inputId = `${idPrefix}-perm-${perm}`;
          return (
            <label
              key={perm}
              htmlFor={inputId}
              className={`flex items-center gap-2 p-2.5 rounded-lg border transition-all cursor-pointer select-none ${
                isChecked
                  ? "border-primary bg-primary/10 text-sidebar dark:text-white font-medium shadow-2xs"
                  : "bg-card dark:bg-card-dark/60 border-sidebar/10 dark:border-white/10 text-sidebar/70 dark:text-white/70 hover:border-primary/20"
              }`}
            >
              <Checkbox
                id={inputId}
                checked={isChecked}
                disabled={disabled}
                onCheckedChange={() => {
                  if (!disabled) onToggle(perm);
                }}
              />
              <span className="text-xs font-medium truncate" title={STAFF_PERMISSION_LABELS[perm]}>
                {STAFF_PERMISSION_LABELS[perm]}
              </span>
            </label>
          );
        })}
      </div>

      {errorMessage && (
        <p className="text-xs text-destructive font-medium">{errorMessage}</p>
      )}
    </div>
  );
}
