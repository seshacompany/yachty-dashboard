import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { decideWithdrawalRequest } from "../services/withdrawalRequests.service";
import type { WithdrawalDecisionPayload } from "../types/withdrawalRequests.types";
import { withdrawalRequestsQueryKeys } from "./useWithdrawalRequests";

type DecisionVariables = {
  id: string;
  payload: WithdrawalDecisionPayload;
};

export function useWithdrawalDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: DecisionVariables) =>
      decideWithdrawalRequest(id, payload),
    onSuccess: (result) => {
      queryClient.invalidateQueries({
        queryKey: withdrawalRequestsQueryKeys.all,
      });
      toast.success(result?.message || "تم تحديث قرار طلب السحب بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تحديث قرار طلب السحب"));
    },
  });
}
