import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useUpdateStaff } from "../hooks/useUpdateStaff";
import { updateStaffSchema, type UpdateStaffFormValues } from "../schemas/staff.schema";
import { STAFF_PERMISSIONS, type StaffItem, type StaffPermission } from "../types/staff.types";
import { StaffFormField } from "./atoms/StaffFormField";
import { StaffPermissionsSelector } from "./molecules/StaffPermissionsSelector";

interface Props { staff: StaffItem | null; open: boolean; onOpenChange: (open: boolean) => void }
const filterValid = (perms?: readonly string[]): StaffPermission[] =>
  Array.isArray(perms) ? perms.filter((p): p is StaffPermission => (STAFF_PERMISSIONS as readonly string[]).includes(p)) : [];

export function UpdateStaffDialog({ staff, open, onOpenChange }: Props) {
  const { mutateAsync: updateStaff, isPending } = useUpdateStaff();
  const { register, handleSubmit, reset, setValue, getValues, watch, formState: { errors } } = useForm<UpdateStaffFormValues>({
    resolver: zodResolver(updateStaffSchema),
    defaultValues: { staff_name: "", phone: "", jobTitle: "", permissions: [] },
  });
  const selected = watch("permissions") ?? [];

  useEffect(() => {
    if (open && staff) {
      reset({ staff_name: staff.staff_name || "", phone: staff.phone || "", jobTitle: staff.jobTitle || "", permissions: filterValid(staff.permissions) });
    }
  }, [open, staff, reset]);

  const togglePerm = (perm: StaffPermission) => {
    const cur = getValues("permissions") ?? [];
    setValue("permissions", cur.includes(perm) ? cur.filter((p) => p !== perm) : [...cur, perm], { shouldValidate: true, shouldDirty: true });
  };

  const onSubmit = async (d: UpdateStaffFormValues) => {
    if (!staff) return;
    try {
      await updateStaff({ id: staff.id, payload: { staff_name: d.staff_name.trim(), phone: d.phone.trim(), jobTitle: d.jobTitle.trim(), permissions: d.permissions } });
      onOpenChange(false);
    } catch { /* handled in hook */ }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !isPending && onOpenChange(v)}>
      <DialogContent dir="rtl" className="max-w-2xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white"><Edit className="size-5 text-primary" />تعديل بيانات الموظف: {staff?.staff_name || "—"}</DialogTitle>
          <DialogDescription className="sr-only">نموذج تعديل بيانات وصلاحيات الموظف</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StaffFormField id="edit-staff_name" label="الاسم" placeholder="أدخل اسم الموظف..." disabled={isPending} error={errors.staff_name?.message} className="space-y-1.5 md:col-span-2" registration={register("staff_name")} />
            <StaffFormField id="edit-phone" label="رقم الهاتف" placeholder="+201012345678" disabled={isPending} error={errors.phone?.message} registration={register("phone")} />
            <StaffFormField id="edit-jobTitle" label="المسمى الوظيفي" placeholder="مثال: Account Specialist" disabled={isPending} error={errors.jobTitle?.message} registration={register("jobTitle")} />
          </div>
          <StaffPermissionsSelector idPrefix="edit" selectedPermissions={selected} disabled={isPending} errorMessage={errors.permissions?.message} onToggle={togglePerm} onSelectAll={() => setValue("permissions", [...STAFF_PERMISSIONS], { shouldValidate: true })} onClearAll={() => setValue("permissions", [], { shouldValidate: true })} />
          <div className="flex items-center justify-end gap-3 border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending} className="px-5 cursor-pointer">إلغاء</Button>
            <Button type="submit" disabled={isPending} className="px-6 flex items-center gap-2 cursor-pointer bg-primary text-white hover:bg-primary/90">{isPending && <Loader2 className="size-4 animate-spin" />}<span>{isPending ? "جاري الحفظ..." : "حفظ التعديلات"}</span></Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
