import { useQuery } from "@tanstack/react-query";
import { getBoatSaleById } from "../services/boatSales.service";
import { boatSaleKeys } from "./boatSaleKeys";

export function useBoatSaleDetails(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: boatSaleKeys.detail(id || ""),
    queryFn: () => getBoatSaleById(id as string),
    enabled: Boolean(id && enabled),
  });
}
