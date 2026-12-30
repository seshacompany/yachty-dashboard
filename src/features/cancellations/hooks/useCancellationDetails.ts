import { useQuery } from "@tanstack/react-query";
import { getCancellationRequestById } from "../services/cancellations.service";
import { cancellationsQueryKeys } from "./useCancellations";

export function useCancellationDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: cancellationsQueryKeys.detail(id ?? ""),
    queryFn: () => getCancellationRequestById(id as string),
    enabled: Boolean(id && enabled),
  });
}
