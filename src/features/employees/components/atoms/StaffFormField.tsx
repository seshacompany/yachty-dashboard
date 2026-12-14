import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

type StaffFormFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
  registration: UseFormRegisterReturn;
};

export function StaffFormField({
  id,
  label,
  placeholder,
  type = "text",
  disabled = false,
  error,
  className,
  registration,
}: StaffFormFieldProps) {
  return (
    <div className={className ?? "space-y-1.5"}>
      <Label htmlFor={id} className="text-xs font-semibold">
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className="bg-muted/40 dark:bg-popover-dark/40"
        {...registration}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
