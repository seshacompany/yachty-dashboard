import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { decideMarketplaceProduct } from "../services/marketplace.service";
import type { MarketplaceDecisionPayload } from "../types/marketplace.types";
import { marketplaceQueryKeys } from "./useMarketplaceProducts";

type DecisionVariables = {
  id: string;
  payload: MarketplaceDecisionPayload;
};

export function useMarketplaceProductDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: DecisionVariables) =>
      decideMarketplaceProduct(id, payload),
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ queryKey: marketplaceQueryKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: marketplaceQueryKeys.detail(variables.id),
      });
      toast.success(result?.message || "تم تحديث حالة المنتج بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر تحديث حالة المنتج"));
    },
  });
}
