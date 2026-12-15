import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, type Resolver } from "react-hook-form";
import {
  platformFeesSchema,
  type PlatformFeesFormValues,
} from "../schemas/platformFees.schema";
import type { PlatformFeeSettings } from "../types/platformFees.types";
import { useUpdatePlatformFees } from "./useUpdatePlatformFees";

export function usePlatformFeesForm(settings?: PlatformFeeSettings) {
  const { mutate, isPending } = useUpdatePlatformFees();

  const form = useForm<PlatformFeesFormValues>({
    resolver: zodResolver(platformFeesSchema) as Resolver<PlatformFeesFormValues>,
  });

  useEffect(() => {
    if (!settings) return;
    form.reset({
      new_boat_under_50_ft: Number(settings.new_boat_under_50_ft ?? 0),
      new_boat_50_ft_and_above: Number(settings.new_boat_50_ft_and_above ?? 0),
      heavy_under_1000_usd: Number(settings.heavy_under_1000_usd ?? 0),
      heavy_1000_to_5000_usd: Number(settings.heavy_1000_to_5000_usd ?? 0),
      heavy_5000_to_20000_usd: Number(settings.heavy_5000_to_20000_usd ?? 0),
      heavy_20000_usd_and_above: Number(settings.heavy_20000_usd_and_above ?? 0),
      marketplace_seller_commission: Number(settings.marketplace_seller_commission ?? 0),
      rental_renter_commission: Number(settings.rental_renter_commission ?? 0),
      rental_owner_commission: Number(settings.rental_owner_commission ?? 0),
      late_cancellation_fee: Number(settings.late_cancellation_fee ?? 0),
    });
  }, [settings, form]);

  const onSubmit = form.handleSubmit((values) => {
    mutate(values);
  });

  return {
    register: form.register,
    errors: form.formState.errors,
    onSubmit,
    isPending,
  };
}
