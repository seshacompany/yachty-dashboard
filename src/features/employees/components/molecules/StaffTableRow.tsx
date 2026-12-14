import { Eye, Loader2, Pencil, Trash2 } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { TableCell, TableRow } from "@/shared/ui/table";
import { statusBadgeStyles, statusValue } from "../../data/tableData";
import type { StaffItem, StaffStatus } from "../../types/staff.types";

type StaffTableRowProps = {
  staff: StaffItem;
  isRowToggling: boolean;
  isAnyToggling: boolean;
  onToggleStatus: (staff: StaffItem) => void;
  onView: (staff: StaffItem) => void;
  onEdit: (staff: StaffItem) => void;
  onDelete: (staff: StaffItem) => void;
};

export function StaffTableRow({
  staff,
  isRowToggling,
  isAnyToggling,
  onToggleStatus,
  onView,
  onEdit,
  onDelete,
}: StaffTableRowProps) {
  const initial = staff.staff_name?.trim()?.[0]?.toUpperCase() || "M";
  const statusStyle = (staff.status && statusBadgeStyles[staff.status as StaffStatus]) || "bg-muted text-sidebar";
  const statusLabel = (staff.status && statusValue[staff.status as StaffStatus]) || staff.status || "—";

  return (
    <TableRow className="border-t border-sidebar/20 dark:border-white/10 transition-colors hover:bg-muted/30 dark:hover:bg-card-dark/40">
      <TableCell className="p-3 py-4 text-center">
        <div className="flex items-center justify-center gap-2.5">
          <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">{initial}</div>
          <span className="font-semibold text-sidebar dark:text-white text-sm">{staff.staff_name || "—"}</span>
        </div>
      </TableCell>
      <TableCell className="p-3 py-4 text-center text-xs font-medium text-sidebar/80 dark:text-white/80">{staff.jobTitle || "—"}</TableCell>
      <TableCell className="p-3 py-4 text-center">
        <div className="flex flex-col items-center gap-0.5" dir="ltr">
          <span className="text-sidebar/90 dark:text-white/90 text-xs truncate max-w-[180px]">{staff.email || "—"}</span>
          {staff.phone && <span className="text-sidebar/60 dark:text-white/60 text-[11px]">{staff.phone}</span>}
        </div>
      </TableCell>
      <TableCell className="p-3 py-4 text-center">
        <button type="button" onClick={() => onToggleStatus(staff)} disabled={isAnyToggling} className={cn("rounded-full px-3 py-1 text-xs font-semibold border inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60", statusStyle)}>
          {isRowToggling && <Loader2 className="size-3 animate-spin" aria-hidden />}<span>{statusLabel}</span>
        </button>
      </TableCell>
      <TableCell className="p-3 py-4 text-center text-xs text-sidebar/70 dark:text-white/70">{staff.created_at ? formatDateToDDMMYYYY(staff.created_at) : "—"}</TableCell>
      <TableCell className="p-3 py-4 text-center">
        <div className="flex items-center justify-center gap-1.5">
          <button type="button" onClick={() => onView(staff)} className="size-8 rounded-lg flex items-center justify-center cursor-pointer bg-primary/10 text-primary hover:bg-primary hover:text-white" title="عرض تفاصيل الموظف"><Eye className="size-4" /></button>
          <button type="button" onClick={() => onEdit(staff)} className="size-8 rounded-lg flex items-center justify-center cursor-pointer bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white" title="تعديل بيانات الموظف"><Pencil className="size-4" /></button>
          <button type="button" onClick={() => onDelete(staff)} className="size-8 rounded-lg flex items-center justify-center cursor-pointer bg-destructive/10 text-destructive hover:bg-destructive hover:text-white" title="حذف الموظف"><Trash2 className="size-4" /></button>
        </div>
      </TableCell>
    </TableRow>
  );
}
