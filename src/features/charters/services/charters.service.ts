import Axios from "@/lib/axios";
import { cleanQueryParams } from "@/lib/queryParams";
import type {
  CharterDecisionPayload,
  CharterDecisionResponse,
  CharterDetailsResponse,
  ChartersQueryParams,
  ChartersResponse,
} from "../types/charters.types";

const BASE_PATH = "/admin/charters";

export async function getCharters(
  params: ChartersQueryParams,
): Promise<ChartersResponse> {
  const { data } = await Axios.get<ChartersResponse>(BASE_PATH, {
    params: cleanQueryParams(params),
  });
  return data;
}

export async function getCharterById(
  id: string,
): Promise<CharterDetailsResponse> {
  const { data } = await Axios.get<CharterDetailsResponse>(
    `${BASE_PATH}/${id}`,
  );
  return data;
}

export async function decideCharter(
  id: string,
  payload: CharterDecisionPayload,
): Promise<CharterDecisionResponse> {
  const { data } = await Axios.patch<CharterDecisionResponse>(
    `${BASE_PATH}/${id}/decision`,
    payload,
  );
  return data;
}
