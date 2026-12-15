import Axios from "@/lib/axios";
import type {
  PlatformFeePayload,
  PlatformFeeResponse,
} from "../types/platformFees.types";

const BASE_PATH = "/admin/platform-fee";

export async function getPlatformFees(): Promise<PlatformFeeResponse> {
  const { data } = await Axios.get<PlatformFeeResponse>(BASE_PATH);
  return data;
}

export async function updatePlatformFees(
  payload: PlatformFeePayload,
): Promise<PlatformFeeResponse> {
  const { data } = await Axios.patch<PlatformFeeResponse>(BASE_PATH, payload);
  return data;
}
