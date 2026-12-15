import { Ship } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { BOAT_LISTING_FEE_FIELDS } from "../../data/platformFees.constants";
import type { PlatformFeesFormValues } from "../../schemas/platformFees.schema";
import { FeeSectionCard } from "./FeeSectionCard";

type Props = {
  register: UseFormRegister<PlatformFeesFormValues>;
  errors: FieldErrors<PlatformFeesFormValues>;
  disabled: boolean;
};

export function BoatListingFeesCard({ register, errors, disabled }: Props) {
  return (
    <FeeSectionCard
      title="رسوم إدراج اليخوت الشهرية (EGP)"
      icon={Ship}
      fields={BOAT_LISTING_FEE_FIELDS}
      register={register}
      errors={errors}
      disabled={disabled}
    />
  );
}
