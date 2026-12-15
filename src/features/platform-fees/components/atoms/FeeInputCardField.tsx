import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import type { FeeFieldConfig } from "../../data/platformFees.constants";
import type { PlatformFeesFormValues } from "../../schemas/platformFees.schema";

type FeeInputCardFieldProps = {
  field: FeeFieldConfig;
  register: UseFormRegister<PlatformFeesFormValues>;
  errors: FieldErrors<PlatformFeesFormValues>;
  disabled: boolean;
};

export function FeeInputCardField({
  field,
  register,
  errors,
  disabled,
}: FeeInputCardFieldProps) {
  const error = errors[field.key]?.message;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={field.key} className="text-xs font-semibold text-sidebar dark:text-white">
        {field.label}
      </Label>
      <div className="relative">
        <Input
          id={field.key}
          type="number"
          step={field.step ?? "1"}
          disabled={disabled}
          dir="ltr"
          className="bg-muted/30 dark:bg-popover-dark/40 pe-14 text-end"
          {...register(field.key)}
        />
        <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-xs font-semibold text-muted-foreground">
          {field.unit}
        </span>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
