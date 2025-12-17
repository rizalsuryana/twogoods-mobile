import { api } from "./api";

export const updateMerchantProfile = async (id: number, data: any) => {
  const res = await api.put(`/merchant-profiles/merchant/profile/${id}`, data);
  return res.data.data;
};
