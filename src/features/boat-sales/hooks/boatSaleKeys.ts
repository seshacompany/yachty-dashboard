import type { GetBoatSalesParams } from "../types";

export const boatSaleKeys = {
  all: ["boat-sales"] as const,
  lists: () => [...boatSaleKeys.all, "list"] as const,
  list: (params: GetBoatSalesParams) =>
    [...boatSaleKeys.lists(), params] as const,
  details: () => [...boatSaleKeys.all, "detail"] as const,
  detail: (id: string) => [...boatSaleKeys.details(), id] as const,
};
