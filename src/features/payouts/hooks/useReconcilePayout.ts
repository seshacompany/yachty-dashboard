import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { reconcilePayout } from "../services/payouts.service";
import type { ReconcilePayoutPayload } from "../types/payouts.types";
import { payoutsQueryKeys } from "./usePayouts";

type ReconcileVariables = {
  id: string;
  payload: ReconcilePayoutPayload;
};

export function useReconcilePayout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: ReconcileVariables) =>
      reconcilePayout(id, payload),
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ queryKey: payoutsQueryKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: payoutsQueryKeys.detail(variables.id),
      });
      toast.success(result?.message || "تمت تسوية وتحديث حالة التحويل بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تسوية أو تحديث حالة التحويل"));
    },
  });
}
