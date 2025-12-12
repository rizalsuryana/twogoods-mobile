import { MerchantListAllResponse, MerchantProfile, User } from "../types/users";
import { api } from "./api";

export async function getAllMerchants(): Promise<MerchantProfile[]> {
  const res = await api.get("/merchant-profiles/all");

  return res.data.data;
}
