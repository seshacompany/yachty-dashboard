import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { decidePayoutDestination } from "../services/payoutDestinations.service";
import type { PayoutDestinationDecisionPayload } from "../types/payoutDestinations.types";
import { payoutDestinationsQueryKeys } from "./usePayoutDestinations";

type DecisionVariables = {
  id: string;
  payload: PayoutDestinationDecisionPayload;
};

export function usePayoutDestinationDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: DecisionVariables) =>
      decidePayoutDestination(id, payload),
    onSuccess: (result) => {
      queryClient.invalidateQueries({
        queryKey: payoutDestinationsQueryKeys.all,
      });
      toast.success(result?.message || "تم تحديث حالة وسيلة السحب بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تحديث حالة وسيلة السحب"));
    },
  });
}
