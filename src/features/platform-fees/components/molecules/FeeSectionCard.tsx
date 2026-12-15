import type { LucideIcon } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { FeeFieldConfig } from "../../data/platformFees.constants";
import type { PlatformFeesFormValues } from "../../schemas/platformFees.schema";
import { FeeInputCardField } from "../atoms/FeeInputCardField";

type FeeSectionCardProps = {
  title: string;
  icon: LucideIcon;
  fields: FeeFieldConfig[];
  register: UseFormRegister<PlatformFeesFormValues>;
  errors: FieldErrors<PlatformFeesFormValues>;
  disabled: boolean;
};

export function FeeSectionCard({
  title,
  icon: Icon,
  fields,
  register,
  errors,
  disabled,
}: FeeSectionCardProps) {
  return (
    <section className="rounded-2xl border border-sidebar/15 dark:border-white/10 bg-card dark:bg-popover-dark/30 p-5 flex flex-col gap-4 shadow-xs">
      <div className="flex items-center gap-2 border-b border-sidebar/10 dark:border-white/10 pb-3 text-primary font-bold text-sm">
        <Icon className="size-4.5" />
        <h3 className="text-sidebar dark:text-white">{title}</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <FeeInputCardField
            key={field.key}
            field={field}
            register={register}
            errors={errors}
            disabled={disabled}
          />
        ))}
      </div>
    </section>
  );
}
