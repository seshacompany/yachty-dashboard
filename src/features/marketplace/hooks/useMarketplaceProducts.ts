import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMarketplaceProducts } from "../services/marketplace.service";
import type { MarketplaceProductsQueryParams } from "../types/marketplace.types";

export const marketplaceQueryKeys = {
  all: ["marketplace-products"] as const,
  lists: () => [...marketplaceQueryKeys.all, "list"] as const,
  list: (params: MarketplaceProductsQueryParams) =>
    [...marketplaceQueryKeys.lists(), params] as const,
  details: () => [...marketplaceQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...marketplaceQueryKeys.details(), id] as const,
};

export function useMarketplaceProducts(params: MarketplaceProductsQueryParams) {
  return useQuery({
    queryKey: marketplaceQueryKeys.list(params),
    queryFn: () => getMarketplaceProducts(params),
    placeholderData: keepPreviousData,
  });
}
