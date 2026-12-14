import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useCreateStaff } from "../hooks/useCreateStaff";
import { createStaffSchema, type CreateStaffFormValues } from "../schemas/staff.schema";
import { STAFF_PERMISSIONS, type StaffPermission } from "../types/staff.types";
import { StaffFormField } from "./atoms/StaffFormField";
import { StaffPasswordField } from "./molecules/StaffPasswordField";
import { StaffPermissionsSelector } from "./molecules/StaffPermissionsSelector";

interface Props { open: boolean; onOpenChange: (open: boolean) => void }
const EMPTY_DEFAULTS: CreateStaffFormValues = { staff_name: "", email: "", phone: "", password: "", jobTitle: "", permissions: [] };

export function CreateStaffDialog({ open, onOpenChange }: Props) {
  const { mutateAsync: createStaff, isPending } = useCreateStaff();
  const { register, handleSubmit, reset, setValue, getValues, watch, formState: { errors } } = useForm<CreateStaffFormValues>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: EMPTY_DEFAULTS,
  });
  const selected = watch("permissions") ?? [];

  const togglePerm = (perm: StaffPermission) => {
    const cur = getValues("permissions") ?? [];
    setValue("permissions", cur.includes(perm) ? cur.filter((p) => p !== perm) : [...cur, perm], { shouldValidate: true, shouldDirty: true });
  };

  const handleClose = () => {
    if (isPending) return;
    reset(EMPTY_DEFAULTS);
    onOpenChange(false);
  };

  const onSubmit = async (d: CreateStaffFormValues) => {
    try {
      await createStaff({ staff_name: d.staff_name.trim(), email: d.email.trim(), password: d.password, phone: d.phone.trim(), jobTitle: d.jobTitle.trim(), permissions: d.permissions });
      handleClose();
    } catch { /* handled in hook */ }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent dir="rtl" className="max-w-2xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white"><UserPlus className="size-5 text-primary" />إضافة موظف جديد</DialogTitle>
          <DialogDescription className="sr-only">نموذج إضافة موظف جديد إلى النظام</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StaffFormField id="staff_name" label="الاسم" placeholder="أدخل اسم الموظف..." disabled={isPending} error={errors.staff_name?.message} registration={register("staff_name")} />
            <StaffFormField id="email" label="البريد الإلكتروني" type="email" placeholder="example@domain.com" disabled={isPending} error={errors.email?.message} registration={register("email")} />
            <StaffFormField id="phone" label="رقم الهاتف" placeholder="+201012345678" disabled={isPending} error={errors.phone?.message} registration={register("phone")} />
            <StaffFormField id="jobTitle" label="المسمى الوظيفي" placeholder="مثال: Account Specialist" disabled={isPending} error={errors.jobTitle?.message} registration={register("jobTitle")} />
            <StaffPasswordField disabled={isPending} error={errors.password?.message} registration={register("password")} />
          </div>
          <StaffPermissionsSelector idPrefix="create" selectedPermissions={selected} disabled={isPending} errorMessage={errors.permissions?.message} onToggle={togglePerm} onSelectAll={() => setValue("permissions", [...STAFF_PERMISSIONS], { shouldValidate: true })} onClearAll={() => setValue("permissions", [], { shouldValidate: true })} />
          <div className="flex items-center justify-end gap-3 border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} disabled={isPending} className="px-5 cursor-pointer">إلغاء</Button>
            <Button type="submit" disabled={isPending} className="px-6 flex items-center gap-2 cursor-pointer bg-primary text-white hover:bg-primary/90">{isPending && <Loader2 className="size-4 animate-spin" />}<span>{isPending ? "جاري الإضافة..." : "إضافة الموظف"}</span></Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
