import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { DetailField } from "@/shared/components/DetailField";
import { statusBadgeStyles, statusValue } from "../../data/tableData";
import type { StaffItem, StaffStatus } from "../../types/staff.types";

type StaffProfileSummaryProps = { staff: StaffItem };

export function StaffProfileSummary({ staff }: StaffProfileSummaryProps) {
  const initial = staff.staff_name?.trim()?.[0]?.toUpperCase() || "M";
  const statusStyle = (staff.status && statusBadgeStyles[staff.status as StaffStatus]) || "bg-muted text-sidebar";
  const statusLabel = (staff.status && statusValue[staff.status as StaffStatus]) || staff.status || "—";
  const fmt = (d?: string | null) => (d ? formatDateToDDMMYYYY(d) : "—");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/10 dark:border-white/10">
        <div className="size-14 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold text-xl shrink-0">{initial}</div>
        <div className="flex-1 text-center sm:text-start space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h3 className="text-lg font-bold text-sidebar dark:text-white">{staff.staff_name || "—"}</h3>
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold border", statusStyle)}>{statusLabel}</span>
          </div>
          <p className="text-sm text-sidebar/70 dark:text-white/70">{staff.jobTitle || "موظف إداري"}</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/20 dark:bg-popover-dark/20 border border-sidebar/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <DetailField label="البريد الإلكتروني" value={staff.email || "—"} ltr />
        <DetailField label="رقم الهاتف" value={staff.phone || "—"} ltr />
        <DetailField label="تاريخ توثيق البريد" value={fmt(staff.email_verified_at)} />
        <DetailField label="تاريخ الاعتماد" value={fmt(staff.approved_at)} />
        <DetailField label="تاريخ الإيقاف" value={fmt(staff.suspended_at)} />
        <DetailField label="تاريخ الإضافة" value={fmt(staff.created_at)} />
      </div>
    </div>
  );
}
