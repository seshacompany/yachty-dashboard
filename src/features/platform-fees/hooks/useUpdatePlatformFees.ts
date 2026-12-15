import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { updatePlatformFees } from "../services/platformFees.service";
import type { PlatformFeePayload } from "../types/platformFees.types";
import { PLATFORM_FEE_QUERY_KEY } from "./usePlatformFees";

export function useUpdatePlatformFees() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: PlatformFeePayload) => updatePlatformFees(payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: PLATFORM_FEE_QUERY_KEY });
      toast.success(res?.message || "تم حفظ إعدادات الرسوم والعمولات بنجاح");
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, "تعذر حفظ إعدادات الرسوم والعمولات"));
    },
  });
}
