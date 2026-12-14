import { CheckCircle2, Shield, User } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { getStaffPermissionLabel, type StaffItem } from "../types/staff.types";
import { StaffProfileSummary } from "./molecules/StaffProfileSummary";

interface StaffDetailsDialogProps {
  staff: StaffItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StaffDetailsDialog({ staff, open, onOpenChange }: StaffDetailsDialogProps) {
  if (!staff) return null;
  const perms = Array.isArray(staff.permissions) ? staff.permissions : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-2xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white"><User className="size-5 text-primary" />الملف التعريفي للموظف</DialogTitle>
          <DialogDescription className="sr-only">تفاصيل وبيانات الموظف</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          <StaffProfileSummary staff={staff} />

          <div className="space-y-3 rounded-xl border border-sidebar/10 dark:border-white/10 p-4 bg-muted/20 dark:bg-popover-dark/20">
            <div className="flex items-center gap-2">
              <Shield className="size-4.5 text-primary" />
              <h4 className="text-sm font-bold text-sidebar dark:text-white">الصلاحيات الممنوحة</h4>
              <span className="text-xs bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-full">{perms.length} صلاحيات</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {perms.length > 0 ? perms.map((perm) => {
                const label = getStaffPermissionLabel(perm);
                return (
                  <div key={perm} className="flex items-center gap-2 p-2.5 rounded-lg bg-card dark:bg-card-dark border border-primary/20 text-sidebar dark:text-white text-xs font-medium">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span className="truncate" title={label}>{label}</span>
                  </div>
                );
              }) : <p className="text-xs text-sidebar/60 dark:text-white/60 col-span-full py-2">لا توجد صلاحيات ممنوحة لهذا الموظف</p>}
            </div>
          </div>

          <div className="flex items-center justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
