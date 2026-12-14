import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { decideCharter } from "../services/charters.service";
import type { CharterDecisionPayload } from "../types/charters.types";
import { chartersQueryKeys } from "./useCharters";

type DecisionVariables = {
  id: string;
  payload: CharterDecisionPayload;
};

export function useCharterDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: DecisionVariables) =>
      decideCharter(id, payload),
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ queryKey: chartersQueryKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: chartersQueryKeys.detail(variables.id),
      });
      toast.success(result?.message || "تم تحديث حالة الرحلة البحرية بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تحديث حالة الرحلة البحرية"));
    },
  });
}
