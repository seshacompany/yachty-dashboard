import { useQuery } from "@tanstack/react-query";
import { getMarketplaceProductById } from "../services/marketplace.service";
import { marketplaceQueryKeys } from "./useMarketplaceProducts";

export function useMarketplaceProductDetails(
  id: string | null,
  enabled: boolean,
) {
  return useQuery({
    queryKey: marketplaceQueryKeys.detail(id ?? ""),
    queryFn: () => getMarketplaceProductById(id as string),
    enabled: Boolean(id && enabled),
  });
}
