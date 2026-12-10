import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getBoatSales } from "../services/boatSales.service";
import { boatSaleKeys } from "./boatSaleKeys";
import type { GetBoatSalesParams } from "../types";

export function useBoatSales(params: GetBoatSalesParams) {
  return useQuery({
    queryKey: boatSaleKeys.list(params),
    queryFn: () => getBoatSales(params),
    placeholderData: keepPreviousData,
  });
}
