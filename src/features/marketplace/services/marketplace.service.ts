import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  MarketplaceDecisionPayload,
  MarketplaceDecisionResponse,
  MarketplaceProductDetailsResponse,
  MarketplaceProductsQueryParams,
  MarketplaceProductsResponse,
} from "../types/marketplace.types";

const BASE_PATH = "/admin/marketplace/products";

export async function getMarketplaceProducts(
  params: MarketplaceProductsQueryParams,
): Promise<MarketplaceProductsResponse> {
  const { data } = await Axios.get<MarketplaceProductsResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getMarketplaceProductById(
  id: string,
): Promise<MarketplaceProductDetailsResponse> {
  const { data } = await Axios.get<MarketplaceProductDetailsResponse>(
    `${BASE_PATH}/${id}`,
  );
  return data;
}

export async function decideMarketplaceProduct(
  id: string,
  payload: MarketplaceDecisionPayload,
): Promise<MarketplaceDecisionResponse> {
  const { data } = await Axios.patch<MarketplaceDecisionResponse>(
    `${BASE_PATH}/${id}/decision`,
    payload,
  );
  return data;
}
