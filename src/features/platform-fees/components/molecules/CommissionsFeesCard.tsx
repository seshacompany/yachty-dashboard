import { Percent } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { COMMISSION_FEE_FIELDS } from "../../data/platformFees.constants";
import type { PlatformFeesFormValues } from "../../schemas/platformFees.schema";
import { FeeSectionCard } from "./FeeSectionCard";

type Props = {
  register: UseFormRegister<PlatformFeesFormValues>;
  errors: FieldErrors<PlatformFeesFormValues>;
  disabled: boolean;
};

export function CommissionsFeesCard({ register, errors, disabled }: Props) {
  return (
    <FeeSectionCard
      title="نسب العمولات والغرامات (%)"
      icon={Percent}
      fields={COMMISSION_FEE_FIELDS}
      register={register}
      errors={errors}
      disabled={disabled}
    />
  );
}
