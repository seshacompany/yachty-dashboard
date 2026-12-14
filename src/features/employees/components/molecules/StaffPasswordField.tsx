import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

type StaffPasswordFieldProps = {
  disabled?: boolean;
  error?: string;
  registration: UseFormRegisterReturn;
};

export function StaffPasswordField({
  disabled = false,
  error,
  registration,
}: StaffPasswordFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-1.5 md:col-span-2">
      <Label htmlFor="staff-password" className="text-xs font-semibold">
        كلمة المرور <span className="text-destructive">*</span>
      </Label>
      <div className="relative">
        <Input
          id="staff-password"
          type={show ? "text" : "password"}
          placeholder="أدخل كلمة المرور (6 أحرف على الأقل)..."
          disabled={disabled}
          className="bg-muted/40 dark:bg-popover-dark/40 pe-10"
          {...registration}
        />
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-sidebar/60 dark:text-white/60 hover:text-primary transition-colors cursor-pointer"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
