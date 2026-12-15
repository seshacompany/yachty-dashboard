import { Cog } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { HEAVY_EQUIPMENT_FEE_FIELDS } from "../../data/platformFees.constants";
import type { PlatformFeesFormValues } from "../../schemas/platformFees.schema";
import { FeeSectionCard } from "./FeeSectionCard";

type Props = {
  register: UseFormRegister<PlatformFeesFormValues>;
  errors: FieldErrors<PlatformFeesFormValues>;
  disabled: boolean;
};

export function HeavyEquipmentFeesCard({ register, errors, disabled }: Props) {
  return (
    <FeeSectionCard
      title="رسوم المعدات الثقيلة الشهرية (EGP)"
      icon={Cog}
      fields={HEAVY_EQUIPMENT_FEE_FIELDS}
      register={register}
      errors={errors}
      disabled={disabled}
    />
  );
}
