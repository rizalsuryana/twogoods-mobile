import { api } from "./api";

export const getMerchantProducts = async (merchantId: number) => {
  const res = await api.get(`/merchant-profiles/${merchantId}`);
  return res.data.data.products;
};
