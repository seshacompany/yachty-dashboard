import { useQuery } from "@tanstack/react-query";
import { getCharterById } from "../services/charters.service";
import { chartersQueryKeys } from "./useCharters";

export function useCharterDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: chartersQueryKeys.detail(id ?? ""),
    queryFn: () => getCharterById(id as string),
    enabled: Boolean(id && enabled),
  });
}
