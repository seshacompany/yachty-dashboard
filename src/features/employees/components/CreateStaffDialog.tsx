import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import {
  createStaffSchema,
  type CreateStaffFormValues,
} from "../schemas/staff.schema";
import { useCreateStaff } from "../hooks/useCreateStaff";
import {
  STAFF_PERMISSIONS,
  type CreateStaffPayload,
  type StaffPermission,
} from "../types/staff.types";
import { StaffPermissionsSelector } from "./molecules/StaffPermissionsSelector";

interface CreateStaffDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateStaffDialog({
  open,
  onOpenChange,
}: CreateStaffDialogProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { mutateAsync: createStaff, isPending } = useCreateStaff();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = useForm<CreateStaffFormValues>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: {
      staff_name: "",
      email: "",
      phone: "",
      password: "",
      jobTitle: "",
      permissions: [],
    },
  });

  const rawPermissions = watch("permissions");
  const selectedPermissions = Array.isArray(rawPermissions)
    ? rawPermissions
    : [];

  const handleTogglePermission = (permission: StaffPermission) => {
    const current = Array.isArray(getValues("permissions"))
      ? getValues("permissions")
      : [];

    const updated = current.includes(permission)
      ? current.filter((p) => p !== permission)
      : [...current, permission];

    setValue("permissions", updated, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleSelectAllPermissions = () => {
    setValue("permissions", [...STAFF_PERMISSIONS], {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleDeselectAllPermissions = () => {
    setValue("permissions", [], {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleClose = () => {
    if (isPending) return;
    reset({
      staff_name: "",
      email: "",
      phone: "",
      password: "",
      jobTitle: "",
      permissions: [],
    });
    setShowPassword(false);
    onOpenChange(false);
  };

  const onSubmit = async (data: CreateStaffFormValues) => {
    try {
      const payload: CreateStaffPayload = {
        staff_name: data.staff_name.trim(),
        email: data.email.trim(),
        password: data.password,
        phone: data.phone.trim(),
        jobTitle: data.jobTitle.trim(),
        permissions: data.permissions as StaffPermission[],
      };

      await createStaff(payload);
      handleClose();
    } catch {
      // Handled in mutation hook toast
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        dir="rtl"
        className="max-w-2xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <UserPlus className="size-5 text-primary" />
            إضافة موظف جديد
          </DialogTitle>
          <DialogDescription className="sr-only">
            نموذج إضافة موظف جديد إلى النظام
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          {/* Personal Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Staff Name */}
            <div className="space-y-1.5">
              <Label htmlFor="staff_name" className="text-xs font-semibold">
                الاسم <span className="text-destructive">*</span>
              </Label>
              <Input
                id="staff_name"
                placeholder="أدخل اسم الموظف..."
                {...register("staff_name")}
                disabled={isPending}
                className="bg-muted/40 dark:bg-popover-dark/40"
              />
              {errors.staff_name && (
                <p className="text-xs text-destructive">
                  {errors.staff_name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold">
                البريد الإلكتروني <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@domain.com"
                {...register("email")}
                disabled={isPending}
                className="bg-muted/40 dark:bg-popover-dark/40"
              />
              {errors.email && (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-xs font-semibold">
                رقم الهاتف <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phone"
                placeholder="+201012345678"
                {...register("phone")}
                disabled={isPending}
                className="bg-muted/40 dark:bg-popover-dark/40"
              />
              {errors.phone && (
                <p className="text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Job Title */}
            <div className="space-y-1.5">
              <Label htmlFor="jobTitle" className="text-xs font-semibold">
                المسمى الوظيفي <span className="text-destructive">*</span>
              </Label>
              <Input
                id="jobTitle"
                placeholder="مثال: Account Verification Specialist"
                {...register("jobTitle")}
                disabled={isPending}
                className="bg-muted/40 dark:bg-popover-dark/40"
              />
              {errors.jobTitle && (
                <p className="text-xs text-destructive">
                  {errors.jobTitle.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5 md:col-span-2">
              <Label htmlFor="password" className="text-xs font-semibold">
                كلمة المرور <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور (6 أحرف على الأقل)..."
                  {...register("password")}
                  disabled={isPending}
                  className="bg-muted/40 dark:bg-popover-dark/40 pl-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-sidebar/60 dark:text-white/60 hover:text-primary transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <StaffPermissionsSelector
            idPrefix="create"
            selectedPermissions={selectedPermissions}
            disabled={isPending}
            errorMessage={errors.permissions?.message}
            onToggle={handleTogglePermission}
            onSelectAll={handleSelectAllPermissions}
            onClearAll={handleDeselectAllPermissions}
          />

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isPending}
              className="px-5 cursor-pointer"
            >
              إلغاء
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="px-6 flex items-center gap-2 cursor-pointer bg-primary text-white hover:bg-primary/90"
            >
              {isPending && <Loader2 className="size-4 animate-spin" />}
              <span>{isPending ? "جاري الإضافة..." : "إضافة الموظف"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
