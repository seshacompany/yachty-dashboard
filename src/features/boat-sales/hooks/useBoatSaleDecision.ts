import { getApiErrorMessage } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { submitBoatSaleDecision } from "../services/boatSales.service";
import { boatSaleKeys } from "./boatSaleKeys";
import type { BoatSaleDecisionPayload } from "../types";

export function useBoatSaleDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: BoatSaleDecisionPayload;
    }) => submitBoatSaleDecision(id, payload),
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ queryKey: boatSaleKeys.all });
      queryClient.invalidateQueries({
        queryKey: boatSaleKeys.detail(variables.id),
      });
      toast.success(result?.message || "تم تحديث حالة اليخت بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تحديث حالة اليخت"));
    },
  });
}
