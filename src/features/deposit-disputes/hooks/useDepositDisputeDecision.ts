import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { decideAdminDepositDispute } from "../services/depositDisputes.service";
import type { DisputeDecisionPayload } from "../types/depositDisputes.types";
import { depositDisputesQueryKeys } from "./useDepositDisputes";

export function useDepositDisputeDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: DisputeDecisionPayload }) =>
      decideAdminDepositDispute(id, payload),
    onSuccess: (_res, vars) => {
      queryClient.invalidateQueries({ queryKey: depositDisputesQueryKeys.all });
      queryClient.invalidateQueries({ queryKey: depositDisputesQueryKeys.detail(vars.id) });
      toast.success("تم تسجيل القرار في النزاع بنجاح");
    },
    onError: (err) => {
      const msg = err instanceof AxiosError ? err.response?.data?.message : undefined;
      toast.error(msg || "تعذر تنفيذ القرار، يرجى المحاولة مرة أخرى");
    },
  });
}
