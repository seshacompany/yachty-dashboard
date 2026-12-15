import { z } from "zod";

const egpFee = z.coerce
  .number({ message: "يجب إدخال رقم صحيح" })
  .min(0, "القيمة يجب أن تكون 0 أو أكثر");

const percentFee = z.coerce
  .number({ message: "يجب إدخال رقم صحيح" })
  .min(0, "النسبة يجب أن تكون بين 0 و 100")
  .max(100, "النسبة يجب أن تكون بين 0 و 100");

export const platformFeesSchema = z.object({
  new_boat_under_50_ft: egpFee,
  new_boat_50_ft_and_above: egpFee,
  heavy_under_1000_usd: egpFee,
  heavy_1000_to_5000_usd: egpFee,
  heavy_5000_to_20000_usd: egpFee,
  heavy_20000_usd_and_above: egpFee,
  marketplace_seller_commission: percentFee,
  rental_renter_commission: percentFee,
  rental_owner_commission: percentFee,
  late_cancellation_fee: percentFee,
});

export type PlatformFeesFormValues = z.infer<typeof platformFeesSchema>;
